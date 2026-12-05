"""
Centralized configuration for BearWhisper (小熊听听).

Groups all configurable model names, API endpoints, voice design personas,
and safety/upload limits in one place.
"""

import os
from dotenv import load_dotenv

load_dotenv()

# Gemini API Configuration
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta"

# Current Gemini Models (Never use legacy 1.5/2.0/2.5 models)
STORY_MODEL = os.getenv("STORY_MODEL", "gemini-4-hydrogen")
TTS_MODEL = os.getenv("TTS_MODEL", "gemini-3.8-flash-tts")

# Picture Book Upload Limits (20 spreads = up to 40-page standard picture book)
MAX_BOOK_IMAGES = 20
MAX_IMAGE_BYTES = 1_500_000  # ~1.5 MB per compressed image

# Supported Target Languages (paired with Mandarin Chinese as primary language)
TARGET_LANGUAGES = {
    "en": {
        "code": "en",
        "name_zh": "英语",
        "name_en": "English",
        "rhythm_note": "重音节拍语言 · 强弱交替如摇篮曲",
    },
    "ru": {
        "code": "ru",
        "name_zh": "俄语",
        "name_en": "Russian",
        "rhythm_note": "弹舌颤音与柔和辅音 · 小尘同款声音游戏",
    },
    "ja": {
        "code": "ja",
        "name_zh": "日语",
        "name_en": "Japanese",
        "rhythm_note": "拍节韵律与丰富自然拟声词",
    },
    "fr": {
        "code": "fr",
        "name_zh": "法语",
        "name_en": "French",
        "rhythm_note": "音节节拍与柔和连诵 · 睡前安抚如耳语",
    },
}

# Prebuilt fallback voices in Gemini 3.8 TTS
FALLBACK_VOICES = {
    "warm_mama": "Kore",
    "bubble_piglet": "Leda",
    "brave_pup": "Puck",
}

# Custom Voice Design personas (100% original, IP-safe woodland characters)
VOICE_DESIGN_PERSONAS = {
    "warm_mama": {
        "display_name": "BearWhisper Warm Mama",
        "gender": "female",
        "language_code": "zh-CN",
        "input": (
            "A warm, gentle, affectionate mother in her early 30s telling a soothing "
            "bedtime story to her young children. Soft breathy warmth, unhurried "
            "natural pacing, musical and comforting."
        ),
    },
    "bubble_piglet": {
        "display_name": "Bubble Piglet Woodland Friend",
        "gender": "female",
        "language_code": "en-GB",
        "input": (
            "A bright, giggly, cheerful little woodland piglet storybook character "
            "with a sweet, crisp, playful British lilt. Curious, friendly, and gentle "
            "enough for bedtime listening."
        ),
    },
    "brave_pup": {
        "display_name": "Brave Pup Woodland Captain",
        "gender": "male",
        "language_code": "en-US",
        "input": (
            "An upbeat, warm-hearted, courageous young storybook puppy friend with a "
            "clear, sunny, encouraging voice. Friendly, steady, and reassuring for "
            "bedtime adventures."
        ),
    },
}

# Official Google Voice Replication Consent Phrases
CONSENT_PHRASES = {
    "zh-CN": "我是此声音的拥有者并授权谷歌使用此声音创建语音合成模型",
    "en-US": "I am the owner of this voice and I consent to Google using this voice to create a synthetic voice model.",
}
