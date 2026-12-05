# 🐻 BearWhisper (小熊听听) — 3 分钟 Demo 录屏分镜 & 3 分钟决赛冲奖 Pitch 讲稿

> **严格对齐 Just Build Lah! 评委指南**：前 10 秒必须说清「给谁用 + 带来什么价值」，同时屏幕上直接展示真实产品画面；全程只走透一条完整端到端流程，直击四大评分维度（Gemini & Google 服务 / Technical Merit / Execution / Wow Factor）。

---

## 一、3 分钟初赛 Demo 录屏分镜（建议 2 分 30 秒，留出安全余量）

| 时间 | 画面操作（录浏览器窗口，建议切到 **EN 英文界面** 方便新加坡评委看懂！） | 口播要点（英文或中英双语均可，建议英文更讨喜） |
| :--- | :--- | :--- |
| **0:00 – 0:15**<br>**黄金 10 秒开场** | 屏幕直接打开已部署好的 **Cloud Run 线上链接**（华德福羊毛画主界面 + 木质绘本架）。 | *"Hi judges! BearWhisper turns any real physical picture book on your shelf into a screen-free, multilingual bedtime audio story—in Mom's own voice or gentle woodland friends—tailored for ages 1 to 7."* |
| **0:15 – 0:40**<br>**真实妈妈故事** | 轻滑展示 4 本羊毛毡绘本封面与 `1–7 岁` 彩虹阶梯，点一下 **`5–6岁`** 再点一下 **`1–2岁`**。 | *"I built this today for my 5-year-old son Ci'en—who loves bilingual bedtime stories and giggles at Russian accents—and my 1-year-old daughter Cining. Backed by pediatric neuroimaging (Hutton et al.'s Goldilocks Effect) and Waldorf early childhood philosophy, we eliminate overstimulating cartoon screens and keep real paper books at the center."* |
| **0:40 – 1:25**<br>**核心工作流演示（Gemini 4 多模态）** | ① 点击 **`📸 Snap Book`** 演示上传真实绘本照片（或直接点选 **`5–6岁 · 三只山羊`** + 选 **`🇷🇺 Russian`** 或 **`🇬🇧 English`** + 切 **`💬 Co-Host`**）→ ② 点击 **`✨ Weave Story`** → ③ 展示生成的双语稿与 **4 个绿标华德福守门员自检**（Faithful / Zero Lecturing / Age Rhythm / Calm），现场微调一个字体现 Human-in-the-loop！ | *"Watch how Gemini 4 Hydrogen reads up to 20 open book spreads—automatically compressed on-device under Cloud Run's limit—and weaves a playful sentence-by-sentence bilingual script. Notice our programmatic Waldorf Guardrail: it verifies faithfulness to the book and blocks any 'repeat after me' lecturing."* |
| **1:25 – 2:10**<br>**Wow Factor（Gemini 3.8 TTS + 护眼哄睡）** | ① 点击 **`🔊 Synthesize Audio`**，播放出 **15–20 秒真实双语音频**（让评委亲耳听清温柔妈妈声或小猪泡泡声！）→ ② 展示 **`🎙️ My Voice`** 里的无状态成人声纹授权抽屉 → ③ 点击 **`🌙 Candlelight`** 进入星空小熊熄屏哄睡模式 + 展示 **`⬇️ Save WAV`**。 | *"Now Gemini 3.8 Flash TTS brings it to life—supporting original IP-safe Voice Design characters, multi-speaker dialogue, and privacy-first stateless adult Voice Replication (`store=False` with mandatory consent verification, strictly protecting children's voices). Tap Candlelight Mode, rest your phone face-down, and let your child drift off screen-free."* |
| **2:10 – 2:30**<br>**收尾与 1→100 愿景** | 切回顶部展示 **EN / 中文** 一键切换与线上 URL。 | *"Built end-to-end today from scratch using Google Antigravity, Gemini 4, Gemini 3.8 TTS, and Cloud Run. Tonight, 20 moms in my community will already test BearWhisper at bedtime with their kids. Thank you!"* |

---

## 二、3 分钟现场决赛 Pitch 逐字稿（English Version · 约 380 词，语速自然刚好 2 分 45 秒）

> **开场（0:00–0:20）— 情感直击**  
> "Hi everyone! Every night at 8:30 PM, my 5-year-old son Ci'en hands me a picture book and asks for a bilingual bedtime story—one line in Chinese, one line in English. Recently on a trip to Russia, he fell in love with how funny Russian sounds, playing with my translation app just to hear new phonemes. And beside him is my 1-year-old daughter Cining.
> As a Waldorf-inspired mom, I have two strict rules: **real human picture books—no AI-made-up plots—and zero glowing cartoon screens before sleep.**"

> **科学与理念支撑（0:20–0:50）— 降维打击的深度**  
> "So today, for my very first end-to-end app, I built **BearWhisper (小熊听听)**—a screen-free, multilingual bedtime storybox for ages 1 to 7.
> Why does this matter? Neuroimaging research by Dr. John Hutton found the *Goldilocks Effect*: animated videos are 'too hot' and drop preschoolers' cross-brain connectivity, while **physical illustrated books paired with warm human audio** hit the 'just right' zone for imagination. And both neuroscience and Waldorf education agree: before age 7, language should be **caught, not taught**—never flashcards or quizzes."

> **现场 Live Demo（0:50–2:15）— 边点边讲**  
> "Let me show you BearWhisper live on Cloud Run.
> First, moms snap **up to 20 open spreads** of any physical picture book—compressed right in the browser to stay well under Cloud Run's payload limit—or pick from our copyright-safe Waldorf starter shelf.
> Second, choose any continuous age from **1 to 7** on our pastel rainbow stepping stones. Watch what happens: for my 1-year-old daughter, Gemini 4 switches to a **2-minute gentle bedtime naming verse**; for my 5-year-old son, it shifts to **sentence-by-sentence bilingual play** across **5 languages: Chinese plus English, Russian, Japanese, and French**.
> Before any audio plays, our **Waldorf Guardrail** programmatically checks for faithfulness and zero lecturing, letting Mom approve the script.
> Now let's listen to **Gemini 3.8 Flash TTS**..." *(播放 15 秒真实音频！)*
> "And here is our favorite part: moms can safely replicate **their own adult voice in 15 seconds** using Google's stateless voice keys (`store=False`) with mandatory spoken consent—keeping children's voiceprints strictly protected—or co-host with original woodland characters designed with Gemini Voice Design. One tap dims the screen into **Candlelight Mode**, so the phone rests face-down while kids listen and flip their real paper book."

> **收尾（2:15–2:45）— 格局与力量**  
> "I built all of this from zero today using **Google Antigravity**, **Gemini 4 Hydrogen**, **Gemini 3.8 Flash TTS**, and **Cloud Run**. Tonight, I'm sharing BearWhisper with 20 moms in my community to test at real bedtimes. Because technology shouldn't steal bedtime with screens—it should give every parent a gentle voice to share the world's languages. Thank you!"

---

## 三、2 分钟评委 Q&A 高频问题防弹回答

1. **Q: Why not clone the child's voice too? / How do you handle voice privacy & safety?**  
   **A:** "Great question! Google's Voice Replication policy strictly limits replication to verified adult speakers with explicit spoken consent—which aligns 100% with our values to protect minors' biometric data. We also use stateless voice keys (`store=False`) so Mom's voice profile is encrypted client-side and never permanently stored on our server. For playful child-like energy, we use Gemini 3.8 Voice Design to create 100% original, IP-safe woodland characters."
2. **Q: How do you prevent Gemini from hallucinating stories or lecturing kids?**  
   **A:** "Three layers: (1) Gemini 4 Hydrogen's 1M multimodal context reads up to 20 sequential spreads at once so plot continuity stays grounded in the physical book; (2) we run a programmatic anti-lecturing guardrail scanning for drill/quiz phrases like 'repeat after me'; and (3) Mom reviews and can edit every single turn before synthesis (human-in-the-loop)."
3. **Q: How did you validate your age-stage framework?**  
   **A:** "We backed every developmental band with 14 peer-reviewed references—including Hutton et al. (2020) on picture-book fMRI connectivity, Wellman's (2001) Theory of Mind false-belief watershed between ages 3–4 and 5–6, Kuhl's (2003) social gating study (which is why we design co-snapping physical books together rather than passive solo screen time), and AAP screen-free guidelines—and openly separated hard evidence from tunable prompt heuristics."
4. **Q: What about picture book copyright?**  
   **A:** "Our built-in Starter Library uses strictly public-domain folktales and original Waldorf verses. User-uploaded book photos are processed ephemerally in-memory for private family bedtime reading at home and are never stored or redistributed."
