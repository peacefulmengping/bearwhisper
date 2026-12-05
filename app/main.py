"""
FastAPI entrypoint for BearWhisper (小熊听听).

Serves the Waldorf-inspired single-page frontend and clean REST endpoints for:
- Curated starter stories & continuous 1–7 age profiles
- Picture book (1–20 spreads) & story bilingual script generation (Gemini 4)
- Stateless adult voice replication (Gemini 3.8 TTS)
- Single & multi-speaker bedtime audio synthesis + downloadable WAV
"""

import base64
import logging
import os
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from app.config import (
    CONSENT_PHRASES,
    GEMINI_API_KEY,
    MAX_BOOK_IMAGES,
    STORY_MODEL,
    TARGET_LANGUAGES,
    TTS_MODEL,
)
from app.gemini_service import (
    create_replicated_mom_voice,
    generate_story_script,
    synthesize_story_audio,
)
from app.stories import STARTER_STORIES, get_story_by_id
from app.waldorf_prompts import AGE_PROFILES

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("bearwhisper.api")

BASE_DIR = Path(__file__).resolve().parent.parent
STATIC_DIR = BASE_DIR / "static"

app = FastAPI(
    title="BearWhisper (小熊听听)",
    description="Waldorf-inspired screen-free multilingual bedtime storytelling powered by Gemini 4 & Gemini 3.8 TTS",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class BookImage(BaseModel):
    mime_type: str = "image/jpeg"
    data: str


class GenerateScriptRequest(BaseModel):
    story_id: Optional[str] = None
    custom_text: Optional[str] = None
    images: List[BookImage] = Field(default_factory=list)
    age_band: str = "5-6"
    target_lang: str = "en"
    dialogue_mode: str = "story"  # "story" | "podcast"
    buddy_persona: str = "bubble_piglet"  # "bubble_piglet" | "brave_pup"
    child_name: str = ""


class ReplicateVoiceRequest(BaseModel):
    source_audio_b64: str
    consent_audio_b64: str


class TurnItem(BaseModel):
    speaker: str = "Mama"
    text: str
    style: str = "warm, gentle bedtime storyteller"


class SynthesizeRequest(BaseModel):
    turns: List[TurnItem]
    voice_choice: str = "warm_mama"
    dialogue_mode: str = "story"
    replicated_voice_key: Optional[str] = None


@app.get("/api/health")
async def health_check() -> Dict[str, Any]:
    """Health check endpoint for Cloud Run and local readiness checks."""
    return {
        "status": "ok",
        "app": "BearWhisper (小熊听听)",
        "story_model": STORY_MODEL,
        "tts_model": TTS_MODEL,
        "api_key_configured": bool(GEMINI_API_KEY),
    }


@app.get("/api/bootstrap")
async def bootstrap_metadata() -> Dict[str, Any]:
    """Return starter stories, 1–7 age bands, languages, and consent phrases."""
    return {
        "stories": STARTER_STORIES,
        "age_profiles": AGE_PROFILES,
        "languages": TARGET_LANGUAGES,
        "max_images": MAX_BOOK_IMAGES,
        "consent_phrases": CONSENT_PHRASES,
        "api_key_configured": bool(GEMINI_API_KEY),
    }


@app.post("/api/generate-script")
async def api_generate_script(req: GenerateScriptRequest) -> Dict[str, Any]:
    """Generate a Waldorf-tailored bilingual bedtime script from photos or starter story."""
    if len(req.images) > MAX_BOOK_IMAGES:
        raise HTTPException(
            status_code=400,
            detail=f"单次最多上传 {MAX_BOOK_IMAGES} 张绘本照片（约可覆盖 40 页标准绘本）。",
        )

    story_text = req.custom_text
    if not req.images and not story_text:
        if not req.story_id:
            raise HTTPException(status_code=400, detail="请先上传绘本照片，或从精选书架选择一篇故事。")
        story = get_story_by_id(req.story_id)
        if not story:
            raise HTTPException(status_code=404, detail="未找到对应的内置故事。")
        story_text = story["text"]

    try:
        result = await generate_story_script(
            age_band=req.age_band,
            target_lang=req.target_lang,
            dialogue_mode=req.dialogue_mode,
            buddy_persona=req.buddy_persona,
            story_text=story_text,
            images=[{"mime_type": img.mime_type, "data": img.data} for img in req.images],
            child_name=req.child_name,
        )
        return result
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Script generation failed")
        raise HTTPException(status_code=502, detail=str(exc))


@app.post("/api/voices/replicate")
async def api_replicate_voice(req: ReplicateVoiceRequest) -> Dict[str, Any]:
    """Create a stateless replicated adult voice key (Mom's real voice)."""
    try:
        return await create_replicated_mom_voice(
            source_wav_b64=req.source_audio_b64,
            consent_wav_b64=req.consent_audio_b64,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Voice replication failed")
        raise HTTPException(status_code=502, detail=str(exc))


@app.post("/api/synthesize")
async def api_synthesize(req: SynthesizeRequest) -> Response:
    """Synthesize approved story script into warm bedtime WAV audio."""
    try:
        wav_bytes = await synthesize_story_audio(
            turns=[t.dict() for t in req.turns],
            voice_choice=req.voice_choice,
            dialogue_mode=req.dialogue_mode,
            replicated_voice_key=req.replicated_voice_key,
        )
        return Response(
            content=wav_bytes,
            media_type="audio/wav",
            headers={
                "Content-Disposition": 'inline; filename="bearwhisper_story.wav"',
                "Cache-Control": "no-store",
            },
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        logger.exception("Audio synthesis failed")
        raise HTTPException(status_code=502, detail=str(exc))


# Mount static frontend
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")


@app.get("/")
async def serve_index() -> FileResponse:
    """Serve the BearWhisper single-page application."""
    return FileResponse(str(STATIC_DIR / "index.html"))


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", "8080"))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=False)
