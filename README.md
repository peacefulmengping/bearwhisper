# 🐻 BearWhisper (小熊听听)

**Waldorf-inspired, screen-free multilingual bedtime storytelling for children aged 1–7.**  
Built with **Google Antigravity**, **Gemini 4 (`gemini-4-hydrogen`)**, and **Gemini 3.8 Flash TTS (`gemini-3.8-flash-tts`)** for *Just Build Lah! with Gemini 4*.

- **Live Demo (Google Cloud Run)**: https://bearwhisper-220503764990.asia-southeast1.run.app

## Why BearWhisper?
Inspired by my 5-year-old son (小尘 / Ci'en) and 1-year-old daughter (小平子 / Cining):
- **Real picture books, not AI hallucinations**: Moms snap 1–20 open book spreads (covering up to a full 40-page picture book) or choose from our copyright-safe Waldorf starter library.
- **Science + Waldorf aligned (1–7 continuous age bands)**: Grounded in developmental neuroimaging (*Hutton et al., 2020* "Goldilocks Effect" — physical illustrated book + audio beats animated screens), *Kuhl et al. (2003)* social gating, *Wellman et al. (2001)* Theory of Mind milestones, and Rudolf Steiner's *"Caught, Not Taught"* early childhood principles.
- **Screen-free, family-voiced audio**: Uses `gemini-3.8-flash-tts` for **stateless adult Voice Replication** (Mom's real voice with mandatory consent verification, zero server-side persistence!), **Voice Design** (original IP-safe woodland characters: Bubble Piglet & Brave Pup), and **Multi-Speaker Bedtime Dialogue**.

Full evidence report with 14 peer-reviewed DOIs & primary sources: [`docs/research_evidence_report.md`](docs/research_evidence_report.md).

## Quick Start (Local)

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Add your GEMINI_API_KEY in .env
uvicorn app.main:app --reload --port 8080
```

Open `http://localhost:8080`.

## Deploy to Google Cloud Run

```bash
gcloud run deploy bearwhisper \
  --source . \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY="YOUR_KEY"
```
