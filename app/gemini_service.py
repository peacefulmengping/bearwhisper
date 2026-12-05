"""
Gemini API service layer for BearWhisper (小熊听听).

Uses the current Gemini Interactions API (v1beta) and Voices API (v1beta) via
async httpx so it runs identically on local macOS Python 3.9+ and Cloud Run
Python 3.12 containers without legacy SDK dependencies.
"""

import asyncio
import base64
import io
import json
import logging
import re
import wave
from typing import Any, Dict, List, Optional

import httpx

from app.config import (
    FALLBACK_VOICES,
    GEMINI_API_BASE,
    GEMINI_API_KEY,
    STORY_MODEL,
    TTS_MODEL,
    VOICE_DESIGN_PERSONAS,
)
from app.waldorf_prompts import build_story_system_instruction

logger = logging.getLogger("bearwhisper.gemini")

# In-memory cache for designed voice IDs created during container lifetime
_DESIGNED_VOICE_CACHE: Dict[str, str] = {}

# Programmatic Waldorf guardrail: forbidden lecturing/quiz phrases
FORBIDDEN_DRILL_PHRASES = [
    "跟我读",
    "跟我念",
    "考考你",
    "这个词的意思是",
    "这个单词是什么意思",
    "repeat after me",
    "what did we learn today",
    "pop quiz",
]


def _get_api_key(override_key: Optional[str] = None) -> str:
    """Resolve Gemini API key from environment or explicit override."""
    key = (override_key or GEMINI_API_KEY or "").strip()
    if not key:
        raise ValueError(
            "未检测到 GEMINI_API_KEY。请在本地 .env 或 Cloud Run 环境变量中配置您的 Gemini API Key。"
        )
    return key


def _extract_interaction_text(resp_json: Dict[str, Any]) -> str:
    """Extract concatenated trailing model text from an Interactions API response."""
    if isinstance(resp_json.get("output_text"), str) and resp_json["output_text"]:
        return resp_json["output_text"]

    # Check standard steps[] schema
    texts: List[str] = []
    for step in resp_json.get("steps", []):
        if step.get("type") == "model_output":
            for item in step.get("content", []):
                if item.get("type") == "text" and item.get("text"):
                    texts.append(item["text"])
    if texts:
        return "\n".join(texts)

    # Fallback: outputs[] schema if returned by v1beta
    for item in resp_json.get("outputs", []):
        if item.get("type") == "text" and item.get("text"):
            texts.append(item["text"])
    return "\n".join(texts)


def _extract_interaction_audio_b64(resp_json: Dict[str, Any]) -> Optional[str]:
    """Extract base64 audio payload from an Interactions API TTS response."""
    if isinstance(resp_json.get("output_audio"), dict) and resp_json["output_audio"].get("data"):
        return resp_json["output_audio"]["data"]

    audio_b64 = None
    for step in resp_json.get("steps", []):
        if step.get("type") == "model_output":
            for item in step.get("content", []):
                if item.get("type") == "audio" and item.get("data"):
                    audio_b64 = item["data"]
    if audio_b64:
        return audio_b64

    for item in resp_json.get("outputs", []):
        if item.get("type") == "audio" and item.get("data"):
            audio_b64 = item["data"]
    return audio_b64


def _clean_json_text(raw: str) -> str:
    """Strip markdown code fences if present around JSON output."""
    cleaned = raw.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return cleaned.strip()


def _run_programmatic_waldorf_check(script_data: Dict[str, Any]) -> Dict[str, Any]:
    """Verify generated turns programmatically against Waldorf zero-lecturing rules."""
    turns = script_data.get("turns", [])
    joined_lower = " ".join(t.get("text", "") for t in turns).lower()
    flagged = [p for p in FORBIDDEN_DRILL_PHRASES if p.lower() in joined_lower]

    guardrail = script_data.get("waldorf_guardrail") or {}
    guardrail["zero_lecturing"] = len(flagged) == 0 and bool(
        guardrail.get("zero_lecturing", True)
    )
    guardrail["programmatic_verified"] = True
    if flagged:
        guardrail["check_summary"] = (
            f"检测到疑似教学口吻词（{', '.join(flagged)}），建议妈妈微调文稿后再播放。"
        )
    elif not guardrail.get("check_summary"):
        guardrail["check_summary"] = "已通过华德福零说教与分龄节奏自检，可直接为宝贝合成声音。"

    script_data["waldorf_guardrail"] = guardrail
    return script_data


async def generate_story_script(
    age_band: str,
    target_lang: str,
    dialogue_mode: str,
    buddy_persona: str = "bubble_piglet",
    story_text: Optional[str] = None,
    images: Optional[List[Dict[str, str]]] = None,
    child_name: str = "",
) -> Dict[str, Any]:
    """
    Generate a Waldorf-aligned bilingual story script using Gemini 4 Hydrogen.

    Accepts either a curated starter story text, custom text, or 1–20 picture
    book spread images (base64 JPEG/PNG).
    """
    api_key = _get_api_key()
    buddy_name = "勇敢小狗旺旺" if buddy_persona == "brave_pup" else "粉红小猪泡泡"
    system_instruction = build_story_system_instruction(
        age_band=age_band,
        target_lang_code=target_lang,
        dialogue_mode=dialogue_mode,
        buddy_name=buddy_name,
    )

    content_parts: List[Dict[str, Any]] = []
    child_greeting = (
        f"The listening child's nickname is '{child_name.strip()}'—you may weave it warmly once at the gentle bedtime ending."
        if child_name and child_name.strip()
        else ""
    )

    if images:
        content_parts.append(
            {
                "type": "text",
                "text": (
                    f"Mom has photographed {len(images)} sequential picture book spread(s) "
                    f"to read with her child tonight. Carefully read the illustrations and any "
                    f"printed text across all pages in order, stay 100% faithful to the real story, "
                    f"and craft the bilingual bedtime script JSON. {child_greeting}"
                ),
            }
        )
        for img in images:
            content_parts.append(
                {
                    "type": "image",
                    "mime_type": img.get("mime_type", "image/jpeg"),
                    "data": img["data"],
                }
            )
    else:
        content_parts.append(
            {
                "type": "text",
                "text": (
                    f"Here is the real picture-book/folktale source text to adapt faithfully "
                    f"into tonight's bedtime script JSON. {child_greeting}\n\n"
                    f"--- SOURCE STORY ---\n{story_text or ''}"
                ),
            }
        )

    payload = {
        "model": STORY_MODEL,
        "system_instruction": system_instruction,
        "input": content_parts,
        "generation_config": {
            "temperature": 0.7,
        },
    }

    logger.info(
        "Calling Gemini story model=%s age=%s lang=%s mode=%s images=%d",
        STORY_MODEL,
        age_band,
        target_lang,
        dialogue_mode,
        len(images or []),
    )

    async with httpx.AsyncClient(timeout=90.0) as client:
        resp = await client.post(
            f"{GEMINI_API_BASE}/interactions",
            headers={
                "x-goog-api-key": api_key,
                "Content-Type": "application/json",
            },
            json=payload,
        )

    if resp.status_code >= 400:
        logger.error("Gemini story API error %s: %s", resp.status_code, resp.text[:600])
        raise RuntimeError(f"Gemini 故事生成接口返回错误 ({resp.status_code}): {resp.text[:300]}")

    raw_text = _extract_interaction_text(resp.json())
    cleaned = _clean_json_text(raw_text)

    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError as exc:
        logger.warning("JSON parse failed, attempting brace extraction: %s", exc)
        match = re.search(r"\{.*\}", cleaned, flags=re.DOTALL)
        if not match:
            raise RuntimeError("模型返回的文稿格式解析失败，请重试一次。")
        parsed = json.loads(match.group(0))

    if not parsed.get("turns"):
        raise RuntimeError("生成的故事文稿为空，请重新尝试。")

    return _run_programmatic_waldorf_check(parsed)


async def get_or_create_designed_voice(persona_key: str) -> str:
    """
    Lazily design & cache a custom BearWhisper woodland voice via Voices API,
    falling back gracefully to expressive prebuilt Gemini 3.8 TTS voices.
    """
    if persona_key in _DESIGNED_VOICE_CACHE:
        return _DESIGNED_VOICE_CACHE[persona_key]

    persona = VOICE_DESIGN_PERSONAS.get(persona_key)
    fallback = FALLBACK_VOICES.get(persona_key, "Kore")
    if not persona:
        return fallback

    api_key = _get_api_key()
    payload = {
        "store": True,
        "voice": {
            "model": TTS_MODEL,
            "type": "prompted",
            "display_name": persona["display_name"],
            "gender": persona["gender"],
            "language_code": persona["language_code"],
            "prompted": {"input": persona["input"]},
        },
    }

    try:
        logger.info("Creating Voice Design persona=%s via %s", persona_key, TTS_MODEL)
        async with httpx.AsyncClient(timeout=45.0) as client:
            resp = await client.post(
                f"{GEMINI_API_BASE}/voices",
                headers={
                    "x-goog-api-key": api_key,
                    "Content-Type": "application/json",
                },
                json=payload,
            )
        if resp.status_code < 400:
            voice_id = resp.json().get("id")
            if voice_id:
                _DESIGNED_VOICE_CACHE[persona_key] = voice_id
                logger.info("Cached designed voice %s -> %s", persona_key, voice_id)
                return voice_id
        logger.warning(
            "Voice Design fallback for %s (%s): %s",
            persona_key,
            resp.status_code,
            resp.text[:250],
        )
    except Exception as exc:
        logger.warning("Voice Design exception for %s: %s", persona_key, exc)

    _DESIGNED_VOICE_CACHE[persona_key] = fallback
    return fallback


async def create_replicated_mom_voice(
    source_wav_b64: str, consent_wav_b64: str
) -> Dict[str, Any]:
    """
    Create a privacy-first stateless replicated voice key (store=False) for an
    adult speaker (Mom) using source_audio + mandatory consent_audio.
    """
    api_key = _get_api_key()
    payload = {
        "store": False,
        "voice": {
            "model": TTS_MODEL,
            "type": "replicated",
            "replicated": {
                "source_audio": {
                    "mime_type": "audio/wav",
                    "data": source_wav_b64,
                },
                "consent_audio": {
                    "mime_type": "audio/wav",
                    "data": consent_wav_b64,
                },
            },
        },
    }

    logger.info("Calling Gemini Voice Replication (stateless store=False)")
    async with httpx.AsyncClient(timeout=60.0) as client:
        resp = await client.post(
            f"{GEMINI_API_BASE}/voices",
            headers={
                "x-goog-api-key": api_key,
                "Content-Type": "application/json",
            },
            json=payload,
        )

    if resp.status_code >= 400:
        logger.error("Voice Replication error %s: %s", resp.status_code, resp.text[:500])
        raise RuntimeError(
            f"声音复刻校验未通过 ({resp.status_code})：请确保在安静环境下由同一位成年人清晰录制两段声音，并准确朗读授权声明。"
        )

    data = resp.json()
    voice_key = data.get("key") or data.get("id")
    if not voice_key:
        raise RuntimeError("未能获取复刻声音密钥，请重试。")

    return {
        "voice_key": voice_key,
        "expire_time": data.get("expire_time"),
        "stateless": True,
    }


def _stitch_wav_chunks(wav_chunks: List[bytes], pause_ms: int = 450) -> bytes:
    """Concatenate multiple WAV byte buffers with a gentle breath pause between chunks."""
    if len(wav_chunks) == 1:
        return wav_chunks[0]

    out_buf = io.BytesIO()
    params = None
    frames_list: List[bytes] = []

    for idx, chunk in enumerate(wav_chunks):
        with wave.open(io.BytesIO(chunk), "rb") as w:
            if params is None:
                params = w.getparams()
            frames_list.append(w.readframes(w.getnframes()))
            if idx < len(wav_chunks) - 1 and params is not None:
                silence_frames = int(params.framerate * (pause_ms / 1000.0))
                frames_list.append(b"\x00" * silence_frames * params.sampwidth * params.nchannels)

    if params is None:
        return wav_chunks[0]

    with wave.open(out_buf, "wb") as out_w:
        out_w.setparams(params)
        for f in frames_list:
            out_w.writeframes(f)

    return out_buf.getvalue()


async def _synthesize_chunk(
    turns_chunk: List[Dict[str, Any]],
    dialogue_mode: str,
    mama_voice_id: str,
    buddy_voice_id: str,
) -> bytes:
    """Synthesize a single chunk of turns via Gemini 3.8 Flash TTS."""
    api_key = _get_api_key()

    if dialogue_mode == "podcast":
        content_items = []
        for turn in turns_chunk:
            spk = "Buddy" if turn.get("speaker") == "Buddy" else "Mama"
            content_items.append(
                {
                    "type": "text",
                    "text": turn["text"],
                    "annotations": [
                        {
                            "type": "speech_metadata",
                            "speaker": spk,
                            "style": turn.get("style", "warm, gentle bedtime storyteller"),
                        }
                    ],
                }
            )
        speech_config: Any = {
            "speakers": [
                {"speaker": "Mama", "voice": mama_voice_id},
                {"speaker": "Buddy", "voice": buddy_voice_id},
            ]
        }
    else:
        content_items = []
        for turn in turns_chunk:
            content_items.append(
                {
                    "type": "text",
                    "text": turn["text"],
                    "annotations": [
                        {
                            "type": "speech_metadata",
                            "style": turn.get("style", "warm, gentle bedtime storyteller"),
                        }
                    ],
                }
            )
        speech_config = [{"voice": mama_voice_id}]

    payload = {
        "model": TTS_MODEL,
        "input": [{"type": "user_input", "content": content_items}],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": speech_config},
    }

    async with httpx.AsyncClient(timeout=120.0) as client:
        resp = await client.post(
            f"{GEMINI_API_BASE}/interactions",
            headers={
                "x-goog-api-key": api_key,
                "Content-Type": "application/json",
            },
            json=payload,
        )

    if resp.status_code >= 400:
        logger.error("Gemini TTS API error %s: %s", resp.status_code, resp.text[:500])
        raise RuntimeError(f"语音合成返回错误 ({resp.status_code}): {resp.text[:250]}")

    audio_b64 = _extract_interaction_audio_b64(resp.json())
    if not audio_b64:
        raise RuntimeError("语音合成未返回音频数据，请稍后重试。")

    return base64.b64decode(audio_b64)


async def synthesize_story_audio(
    turns: List[Dict[str, Any]],
    voice_choice: str,
    dialogue_mode: str,
    replicated_voice_key: Optional[str] = None,
) -> bytes:
    """
    Synthesize a complete bedtime story into a single high-fidelity WAV buffer.

    Supports:
    - voice_choice == "warm_mama": Warm Mama Voice Design (or Kore fallback)
    - voice_choice == "replicated_mama": Mom's real replicated voicekey_...
    - voice_choice == "bubble_piglet": Playful British woodland piglet voice
    - voice_choice == "brave_pup": Sunny, brave woodland puppy captain voice
    - dialogue_mode == "podcast": Mama (warm or replicated) + chosen woodland buddy
    """
    if not turns:
        raise ValueError("没有可合成的故事文稿。")

    # Resolve primary & secondary voices
    if dialogue_mode == "podcast":
        mama_voice = (
            replicated_voice_key
            if replicated_voice_key
            else await get_or_create_designed_voice("warm_mama")
        )
        buddy_key = voice_choice if voice_choice in ("bubble_piglet", "brave_pup") else "bubble_piglet"
        buddy_voice = await get_or_create_designed_voice(buddy_key)
    else:
        if voice_choice == "replicated_mama" and replicated_voice_key:
            mama_voice = replicated_voice_key
        else:
            mama_voice = await get_or_create_designed_voice(voice_choice)
        buddy_voice = mama_voice

    logger.info(
        "Synthesizing %d turns via %s mode=%s voice_choice=%s",
        len(turns),
        TTS_MODEL,
        dialogue_mode,
        voice_choice,
    )

    # Chunk into groups of 8 turns and synthesize in parallel for fast bedtime response
    chunk_size = 8
    chunks = [turns[i : i + chunk_size] for i in range(0, len(turns), chunk_size)]
    wav_chunks = list(
        await asyncio.gather(
            *[
                _synthesize_chunk(chunk, dialogue_mode, mama_voice, buddy_voice)
                for chunk in chunks
            ]
        )
    )

    return _stitch_wav_chunks(wav_chunks)
