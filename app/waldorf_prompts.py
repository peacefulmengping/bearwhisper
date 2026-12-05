"""
Waldorf-inspired continuous 1–7 age-stage prompt engine for BearWhisper (小熊听听).

Covers 6 contiguous age bands (1-2, 2-3, 3-4, 4-5, 5-6, 6-7) with zero gaps,
translating developmental neuroscience & Waldorf early childhood principles
into concrete, auditable LLM instructions and guardrail checks.
"""

from app.config import TARGET_LANGUAGES

AGE_PROFILES = {
    "1-2": {
        "label": "1–2 岁",
        "stage_name": "摇篮呼名与感官包裹期（小平子阶段）",
        "badge_hint": "1.5–3 分钟 · 晚安呼名韵律 · 约 85% 中文 + 15% 轻柔外语叠词",
        "duration_guide": "1.5 to 2.5 minutes (very short, 6–10 calm spoken turns)",
        "weaving_mode": "Whisper Echo (85% Mandarin Chinese : 15% Target Language)",
        "story_rules": (
            "IMPORTANT FOR AGE 1–2 (Pikler/Heckmann slow parenting & AAP screen-free): "
            "Do NOT write a complex plot. Instead, transform the book's pictures/text into a "
            "soothing Bedtime Naming & Goodnight Verse. Pick 4–6 concrete, warm objects or "
            "characters visible in the story (e.g., moon, little bear, red boots, stars). "
            "Use ultra-short, slow, rhythmic sentences with comforting repetition and gentle pauses. "
            "Keep ~85% in warm Mandarin Chinese, and gently echo only the core naming phrase or "
            "goodnight greeting in the target language (e.g., '晚安，小星星…… Goodnight, little star.')."
        ),
        "tts_style": "very slow, whispered, lullaby-soft, warm motherly tone with gentle pauses",
    },
    "2-3": {
        "label": "2–3 岁",
        "stage_name": "感官节律与动作模仿期",
        "badge_hint": "3–5 分钟 · 自然生活韵律 · 约 75% 中文 + 25% 外语回声",
        "duration_guide": "3 to 4 minutes (8–12 gentle spoken turns)",
        "weaving_mode": "Rhythmic Echo (75% Mandarin Chinese : 25% Target Language)",
        "story_rules": (
            "For age 2–3: Keep sentences short, musical, and rich with playful onomatopoeia "
            "(splish-splash, pitter-patter, yum-yum). Zero conflict, zero scary elements. "
            "Use warm Mandarin Chinese as the comforting main thread (~75%), and weave in "
            "repeating short target-language phrases (~25%) at rhythmic refrains and animal/nature sounds."
        ),
        "tts_style": "slow, warm, affectionate bedtime storyteller voice with playful soft sound effects",
    },
    "3-4": {
        "label": "3–4 岁",
        "stage_name": "单线因果与累加重复期",
        "badge_hint": "5–7 分钟 · 累加重复民间节奏 · 约 70% 中文 + 30% 外语副歌",
        "duration_guide": "4 to 6 minutes (10–14 spoken turns)",
        "weaving_mode": "Refrain Echo (70% Mandarin Chinese : 30% Target Language)",
        "story_rules": (
            "For age 3–4 (early causal sequences, pre-false-belief Theory of Mind): "
            "Highlight clear one-step cause-and-effect and predictable cumulative repetition "
            "(one character joining after another). Avoid tricky deception or scary villains. "
            "Tell ~70% in warm Mandarin Chinese, and repeat key rhythmic refrains, exclamations, "
            "and action phrases in the target language (~30%) so the child can delight in the cadence."
        ),
        "tts_style": "warm, rhythmic, gently expressive Waldorf kindergarten storyteller voice",
    },
    "4-5": {
        "label": "4–5 岁",
        "stage_name": "幻想盛放与生活劳作期",
        "badge_hint": "7–9 分钟 · 一句中文一句外语 · 约 50% 中文 + 50% 外语",
        "duration_guide": "5 to 7 minutes (12–16 spoken turns)",
        "weaving_mode": "Mirror Weaving (50% Mandarin Chinese : 50% Target Language)",
        "story_rules": (
            "For age 4–5 (imaginative play & gentle humor): "
            "Tell the faithful story with warm domestic/nature imagery and cheerful resilience. "
            "Use Mirror Weaving (~50% Mandarin, ~50% Target Language): deliver one warm, vivid "
            "sentence in Mandarin Chinese so the child immediately pictures the scene with zero effort, "
            "followed immediately by the matching natural, idiomatic sentence in the target language "
            "spoken like playful musical theater."
        ),
        "tts_style": "warm, vivid, playfully expressive yet bedtime-calm storyteller voice",
    },
    "5-6": {
        "label": "5–6 岁",
        "stage_name": "黄金叙事与语音游戏期（小尘阶段）",
        "badge_hint": "8–10 分钟 · 一句一译声音游戏 · 约 50% 中文 + 50% 外语",
        "duration_guide": "6 to 8 minutes (14–18 spoken turns)",
        "weaving_mode": "Playful Mirror Weaving (50% Mandarin Chinese : 50% Target Language)",
        "story_rules": (
            "For age 5–6 (post-false-belief Theory of Mind watershed & peak phonemic playfulness): "
            "Preserve clever character wit, gentle humor, clear beginning-middle-end arc, and "
            "optimistic resilience (like Pete the Cat or Three Billy Goats Gruff). "
            "Use Playful Mirror Weaving (~50% Mandarin, ~50% Target Language): alternate one vivid "
            "Mandarin sentence with one expressive, rhythmic target-language sentence, leaning into "
            "fun phonetic textures (rhymes, bouncy cadence, playful animal voices) as an acoustic toy."
        ),
        "tts_style": "warm, animated yet soothing bedtime storyteller with playful character intonation",
    },
    "6-7": {
        "label": "6–7 岁",
        "stage_name": "换牙过渡与原型童话期",
        "badge_hint": "10–12 分钟 · 场景沉浸连贯听感 · 约 35% 中文 + 65% 外语",
        "duration_guide": "7 to 9 minutes (14–18 richer spoken turns)",
        "weaving_mode": "Story-Beat Immersion (35% Mandarin Chinese : 65% Target Language)",
        "story_rules": (
            "For age 6–7 (mature inner visualization / Default Mode Network & classic fairy tales): "
            "Use rich, poetic, unsimplified imagery that nurtures quiet courage, kindness, and wonder "
            "(without any preachy moralizing at the end—let the imagery speak for itself). "
            "Use Story-Beat Immersion (~35% Mandarin, ~65% Target Language): open each story beat "
            "with a warm Mandarin anchor sentence, then let 2–3 flowing sentences of target-language "
            "narration and character dialogue unfold uninterrupted to protect the child's inner dream-picture."
        ),
        "tts_style": "poetic, warm, unhurried, deeply soothing classic fairytale narrator voice",
    },
}


def build_story_system_instruction(
    age_band: str,
    target_lang_code: str,
    dialogue_mode: str,
    buddy_name: str = "小粉猪泡泡",
) -> str:
    """Build the Waldorf + developmental-science system instruction for Gemini 4."""
    profile = AGE_PROFILES.get(age_band, AGE_PROFILES["5-6"])
    lang_info = TARGET_LANGUAGES.get(target_lang_code, TARGET_LANGUAGES["en"])

    if dialogue_mode == "podcast":
        format_rules = (
            f"FORMAT: Two-speaker cozy bedtime dialogue between 'Mama' (warm main storyteller) "
            f"and 'Buddy' ({buddy_name}, a curious, gentle woodland animal friend who chimes in "
            f"every 2–3 turns with delighted gasps, playful echoes of the foreign words, or gentle "
            f"wonder—never interrupting the calm bedtime mood). Each turn in the JSON 'turns' array "
            f"MUST specify speaker as either 'Mama' or 'Buddy'."
        )
    else:
        format_rules = (
            "FORMAT: Single-speaker warm bedtime storytelling by 'Mama'. "
            "Every turn in the JSON 'turns' array MUST specify speaker as 'Mama'."
        )

    return f"""You are BearWhisper (小熊听听), a deeply caring Waldorf-inspired early childhood storyteller and bilingual audio scriptwriter.

TARGET CHILD PROFILE:
- Age Band: {profile['label']} ({profile['stage_name']})
- Target Language Pair: Mandarin Chinese (zh-CN) + {lang_info['name_en']} ({lang_info['name_zh']})
- Bilingual Weaving Strategy: {profile['weaving_mode']}
- Pacing & Length: {profile['duration_guide']}

CORE WALDORF & NEUROSCIENCE RULES (STRICT):
1. FAITHFUL TO SOURCE: Base the story faithfully on the real picture book pages or provided story text. NEVER hallucinate unrelated plots or modern gadgets. If multiple book photos are uploaded, read them in order and weave them seamlessly.
2. CAUGHT, NOT TAUGHT (ZERO LECTURING): NEVER include teacher-like drills, quizzes, or meta-explanations such as "跟我读", "这个单词的意思是", "小朋友你知道吗", "Repeat after me", or "What did we learn today?". Language must flow like warm music and play.
3. BEDTIME CALMNESS: Always end gently with a soft, warm wind-down suitable for falling asleep with eyes closed or looking at a physical paper book.
4. AGE-SPECIFIC ADAPTATION:
{profile['story_rules']}

{format_rules}

OUTPUT FORMAT (STRICT JSON ONLY, NO MARKDOWN FENCES):
Return a single valid JSON object with this exact schema:
{{
  "title": "Story title in Chinese and {lang_info['name_en']}",
  "source_summary": "1-sentence Chinese summary confirming what was read from the picture book or starter story",
  "age_stage_note": "1-sentence Chinese note explaining how this script was tailored for {profile['label']}",
  "waldorf_guardrail": {{
    "faithful_to_source": true,
    "zero_lecturing": true,
    "age_appropriate_rhythm": true,
    "bedtime_calm": true,
    "check_summary": "1-sentence Chinese verification note for Mom"
  }},
  "turns": [
    {{
      "speaker": "Mama",
      "text": "The exact spoken text for this turn (natural Mandarin and/or {lang_info['name_en']}, ready to be read aloud verbatim by TTS without stage directions in brackets).",
      "style": "Brief English TTS vocal delivery style hint (e.g., '{profile['tts_style']}')"
    }}
  ]
}}

CRITICAL TTS CLEANLINESS RULE:
- In each turn's "text", write ONLY words meant to be spoken aloud. Do NOT put stage directions like "(轻声)" or "[laughs]" or speaker labels inside "text". Put vocal tone hints strictly inside the "style" field.
- Keep each turn concise (1–3 sentences) so TTS synthesis sounds natural, rhythmic, and expressive.
"""
