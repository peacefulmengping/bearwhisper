/**
 * BearWhisper (小熊听听) — Waldorf Needle-Felted Storybook Music Box
 * Full Bilingual UI (中文 / English) + Mobile PWA + 24kHz WAV Voice Replication
 */

const I18N = {
  zh: {
    toggleBtn: "🌐 EN",
    topNight: "🌙 熄屏",
    brandTitle: "小熊听听 · BearWhisper",
    brandTagline: "把家里的纸质绘本，轻轻织成 1–7 岁多语晚安故事",
    bookshelf: "今晚读哪一本？",
    bookshelfHint: "点封面即选 · 或拍家里绘本",
    camLabel: "拍绘本",
    camSub: "1–20 页",
    dropTitle: "拍下绘本对开页（支持 1–20 张）",
    dropHint: "平摊拍左右两页 · 自动无感压缩",
    ageTitle: "宝贝岁数",
    langPrefix: "🌍 中文 +",
    childPlaceholder: "🧸 宝贝小名（选填）",
    voiceTitle: "谁来轻声讲述？",
    modeSolo: "📖 单人讲",
    modeDuo: "💬 亲子对话",
    vMama: "温柔妈妈",
    vClone: "录我的声音",
    vPiglet: "小猪泡泡",
    vPup: "小狗旺旺",
    repTitle: "🎙️ 15 秒安全复刻「妈妈原声」（仅限成年人本人 · 不留存服务器）",
    consentLead: "授权朗读：",
    recSample: "🎤 1. 录 10–15 秒样本",
    recConsent: "🛡️ 2. 录上方授权语",
    stopRec: "⏹️ 点击停止",
    notRec: "未录制",
    createKey: "✨ 提炼妈妈声纹",
    keySaved: "✅ 本机已存妈妈声纹，可直接用",
    genBtn: "✨ 生成故事",
    genBusy: "⏳ 编织中...",
    synthBtn: "🔊 合成睡前音频",
    candleBtn: "🌙 熄屏哄睡",
    speedLbl: "语速",
    downloadBtn: "⬇️ 保存音频",
    dockSafe: "✓ 华德福零说教",
    gFaithful: "忠实原著",
    gNoLecture: "零说教",
    gRhythm: "岁节律",
    gCalm: "助眠温和",
    overlayTitle: "晚安，宝贝",
    overlayHint: "点击小熊暂停或继续 · 手机扣放床头，只留温柔声音",
    exitCandle: "退出护眼模式",
    ages: [
      { key: "1-2", num: "1–2", tag: "呼名", hint: "1–2 岁 · 晚安呼名童谣 · 约 2 分钟", cls: "stone-1" },
      { key: "2-3", num: "2–3", tag: "韵律", hint: "2–3 岁 · 拟声词韵律回声 · 约 4 分钟", cls: "stone-2" },
      { key: "3-4", num: "3–4", tag: "重复", hint: "3–4 岁 · 累加重复民间节奏 · 约 6 分钟", cls: "stone-3" },
      { key: "4-5", num: "4–5", tag: "幻想", hint: "4–5 岁 · 一句中文一句外语 · 约 7 分钟", cls: "stone-4" },
      { key: "5-6", num: "5–6", tag: "双语戏", hint: "5–6 岁 · 一句一译声音游戏 · 约 8 分钟", cls: "stone-5" },
      { key: "6-7", num: "6–7", tag: "童话", hint: "6–7 岁 · 场景沉浸原型童话 · 约 10 分钟", cls: "stone-6" },
    ],
    bookTitles: {
      goodnight_bear_walk: "晚安散步",
      enormous_turnip: "拔萝卜",
      three_billy_goats: "三只山羊",
      elves_and_shoemaker: "小精灵",
    },
    langNames: { en: "英语", ru: "俄语", ja: "日语", fr: "法语" },
  },
  en: {
    toggleBtn: "🌐 中文",
    topNight: "🌙 Dim",
    brandTitle: "BearWhisper · 小熊听听",
    brandTagline: "Waldorf-inspired screen-free multilingual bedtime storybox (Ages 1–7)",
    bookshelf: "Pick Tonight's Book",
    bookshelfHint: "Tap a cover or snap your real picture book",
    camLabel: "Snap Book",
    camSub: "1–20 pages",
    dropTitle: "Snap or upload open book spreads (1–20 photos)",
    dropHint: "Lay the book flat to capture two pages per shot · Auto-compressed",
    ageTitle: "Child's Age",
    langPrefix: "🌍 Mandarin +",
    childPlaceholder: "🧸 Child's nickname (optional)",
    voiceTitle: "Who Tells Tonight's Story?",
    modeSolo: "📖 Solo",
    modeDuo: "💬 Co-Host",
    vMama: "Warm Mama",
    vClone: "My Voice",
    vPiglet: "Bubble Piglet",
    vPup: "Brave Pup",
    repTitle: "🎙️ 15s Stateless Mom Voice Replication (Adult Consent Required · Zero Server Storage)",
    consentLead: "Read aloud verbatim: ",
    recSample: "🎤 1. Record 10–15s sample",
    recConsent: "🛡️ 2. Record consent above",
    stopRec: "⏹️ Stop",
    notRec: "Not recorded",
    createKey: "✨ Create My Voice Key",
    keySaved: "✅ Mom's voice key ready on this device",
    genBtn: "✨ Weave Story",
    genBusy: "⏳ Weaving...",
    synthBtn: "🔊 Synthesize Audio",
    candleBtn: "🌙 Candlelight",
    speedLbl: "Speed",
    downloadBtn: "⬇️ Save WAV",
    dockSafe: "✓ Waldorf Zero-Drill",
    gFaithful: "Faithful to Book",
    gNoLecture: "Zero Lecturing",
    gRhythm: "yr Rhythm",
    gCalm: "Bedtime Calm",
    overlayTitle: "Goodnight, Little One",
    overlayHint: "Tap Little Bear to pause/play · Rest phone face-down for screen-free sleep",
    exitCandle: "Exit Night Mode",
    ages: [
      { key: "1-2", num: "1–2", tag: "Lullaby", hint: "Ages 1–2 · Bedtime naming verse · ~2 min", cls: "stone-1" },
      { key: "2-3", num: "2–3", tag: "Rhythm", hint: "Ages 2–3 · Nature sound echo · ~4 min", cls: "stone-2" },
      { key: "3-4", num: "3–4", tag: "Repeat", hint: "Ages 3–4 · Cumulative folktale · ~6 min", cls: "stone-3" },
      { key: "4-5", num: "4–5", tag: "Wonder", hint: "Ages 4–5 · Mirror bilingual play · ~7 min", cls: "stone-4" },
      { key: "5-6", num: "5–6", tag: "Play", hint: "Ages 5–6 · Sentence-by-sentence bilingual · ~8 min", cls: "stone-5" },
      { key: "6-7", num: "6–7", tag: "Tale", hint: "Ages 6–7 · Story-beat immersion · ~10 min", cls: "stone-6" },
    ],
    bookTitles: {
      goodnight_bear_walk: "Goodnight Bear",
      enormous_turnip: "Giant Turnip",
      three_billy_goats: "3 Billy Goats",
      elves_and_shoemaker: "The Elves",
    },
    langNames: { en: "English", ru: "Russian", ja: "Japanese", fr: "French" },
  },
};

const LANG_FLAGS = { en: "🇬🇧", ru: "🇷🇺", ja: "🇯🇵", fr: "🇫🇷" };

const state = {
  uiLang: "zh", // "zh" | "en"
  sourceMode: "shelf",
  stories: [],
  ageProfiles: {},
  languages: {},
  consentPhrases: {
    "zh-CN": "我是此声音的拥有者并授权谷歌使用此声音创建语音合成模型",
    "en-US": "I am the owner of this voice and I consent to Google using this voice to create a synthetic voice model.",
  },
  maxImages: 20,
  selectedStoryId: "three_billy_goats",
  uploadedImages: [],
  ageBand: "5-6",
  targetLang: "en",
  dialogueMode: "story",
  voiceChoice: "warm_mama",
  replicatedVoiceKey: localStorage.getItem("bearwhisper_mom_voice_key") || "",
  generatedScript: null,
  audioBlobUrl: null,
  sampleWavB64: null,
  consentWavB64: null,
  activeRecorder: null,
};

const el = {
  apiStatusPill: document.getElementById("apiStatusPill"),
  btnUiLang: document.getElementById("btnUiLang"),
  btnTopNight: document.getElementById("btnTopNight"),
  brandTitle: document.getElementById("brandTitle"),
  brandTagline: document.getElementById("brandTagline"),
  lblBookshelf: document.getElementById("lblBookshelf"),
  lblBookshelfHint: document.getElementById("lblBookshelfHint"),
  lblCamera: document.getElementById("lblCamera"),
  camCountHint: document.getElementById("camCountHint"),
  lblDropTitle: document.getElementById("lblDropTitle"),
  lblDropHint: document.getElementById("lblDropHint"),
  lblAgeTitle: document.getElementById("lblAgeTitle"),
  lblLangPrefix: document.getElementById("lblLangPrefix"),
  lblVoiceTitle: document.getElementById("lblVoiceTitle"),
  btnModeSolo: document.getElementById("btnModeSolo"),
  btnModeDuo: document.getElementById("btnModeDuo"),
  vNameMama: document.getElementById("vNameMama"),
  vNameClone: document.getElementById("vNameClone"),
  vNamePiglet: document.getElementById("vNamePiglet"),
  vNamePup: document.getElementById("vNamePup"),
  lblRepTitle: document.getElementById("lblRepTitle"),
  lblConsentLead: document.getElementById("lblConsentLead"),
  consentTextDisplay: document.getElementById("consentTextDisplay"),
  bookshelfRow: document.getElementById("bookshelfRow"),
  btnCameraTile: document.getElementById("btnCameraTile"),
  photoDrawer: document.getElementById("photoDrawer"),
  dropzone: document.getElementById("dropzone"),
  photoInput: document.getElementById("photoInput"),
  photoCountRow: document.getElementById("photoCountRow"),
  thumbsGrid: document.getElementById("thumbsGrid"),
  rainbowAges: document.getElementById("rainbowAges"),
  stageBadge: document.getElementById("stageBadge"),
  langRibbon: document.getElementById("langRibbon"),
  childNameInput: document.getElementById("childNameInput"),
  voiceMedallions: document.getElementById("voiceMedallions"),
  replicationDrawer: document.getElementById("replicationDrawer"),
  btnRecSample: document.getElementById("btnRecSample"),
  btnRecConsent: document.getElementById("btnRecConsent"),
  sampleStatus: document.getElementById("sampleStatus"),
  consentStatus: document.getElementById("consentStatus"),
  samplePreview: document.getElementById("samplePreview"),
  consentPreview: document.getElementById("consentPreview"),
  btnCreateVoiceKey: document.getElementById("btnCreateVoiceKey"),
  voiceKeyStatus: document.getElementById("voiceKeyStatus"),
  scriptStatus: document.getElementById("scriptStatus"),
  reviewSection: document.getElementById("reviewSection"),
  scriptTitle: document.getElementById("scriptTitle"),
  scriptSummary: document.getElementById("scriptSummary"),
  guardrailStrip: document.getElementById("guardrailStrip"),
  turnsList: document.getElementById("turnsList"),
  btnSynthesize: document.getElementById("btnSynthesize"),
  audioStatus: document.getElementById("audioStatus"),
  playerStrip: document.getElementById("playerStrip"),
  playerTitle: document.getElementById("playerTitle"),
  audioPlayer: document.getElementById("audioPlayer"),
  lblSpeed: document.getElementById("lblSpeed"),
  speedSelect: document.getElementById("speedSelect"),
  btnDownloadAudio: document.getElementById("btnDownloadAudio"),
  btnCandleMode: document.getElementById("btnCandleMode"),
  btnDockNight: document.getElementById("btnDockNight"),
  dockCoverImg: document.getElementById("dockCoverImg"),
  dockTitle: document.getElementById("dockTitle"),
  dockSub: document.getElementById("dockSub"),
  btnGenerateScript: document.getElementById("btnGenerateScript"),
  bedtimeOverlay: document.getElementById("bedtimeOverlay"),
  candlePlayBtn: document.getElementById("candlePlayBtn"),
  overlayTitle: document.getElementById("overlayTitle"),
  overlayHint: document.getElementById("overlayHint"),
  btnExitCandle: document.getElementById("btnExitCandle"),
};

function t() {
  return I18N[state.uiLang];
}

function showToast(node, msg, kind = "info") {
  node.textContent = msg;
  node.className = `toast ${kind}`;
  node.classList.remove("hidden");
}

function hideToast(node) {
  node.classList.add("hidden");
}

function applyUiLanguage() {
  const dict = t();
  el.btnUiLang.textContent = dict.toggleBtn;
  el.btnTopNight.textContent = dict.topNight;
  el.brandTitle.textContent = dict.brandTitle;
  el.brandTagline.textContent = dict.brandTagline;
  el.lblBookshelf.textContent = dict.bookshelf;
  el.lblBookshelfHint.textContent = dict.bookshelfHint;
  el.lblCamera.textContent = dict.camLabel;
  el.lblDropTitle.textContent = dict.dropTitle;
  el.lblDropHint.textContent = dict.dropHint;
  el.lblAgeTitle.textContent = dict.ageTitle;
  el.lblLangPrefix.textContent = dict.langPrefix;
  el.childNameInput.placeholder = dict.childPlaceholder;
  el.lblVoiceTitle.textContent = dict.voiceTitle;
  el.btnModeSolo.textContent = dict.modeSolo;
  el.btnModeDuo.textContent = dict.modeDuo;
  el.vNameMama.textContent = dict.vMama;
  el.vNameClone.textContent = dict.vClone;
  el.vNamePiglet.textContent = dict.vPiglet;
  el.vNamePup.textContent = dict.vPup;
  el.lblRepTitle.textContent = dict.repTitle;
  el.lblConsentLead.textContent = dict.consentLead;
  el.consentTextDisplay.textContent =
    state.uiLang === "en" ? state.consentPhrases["en-US"] : state.consentPhrases["zh-CN"];
  if (!state.sampleWavB64) {
    el.btnRecSample.textContent = dict.recSample;
    el.sampleStatus.textContent = dict.notRec;
  }
  if (!state.consentWavB64) {
    el.btnRecConsent.textContent = dict.recConsent;
    el.consentStatus.textContent = dict.notRec;
  }
  el.btnCreateVoiceKey.textContent = dict.createKey;
  if (state.replicatedVoiceKey) el.voiceKeyStatus.textContent = dict.keySaved;
  if (!el.btnGenerateScript.disabled) el.btnGenerateScript.textContent = dict.genBtn;
  el.btnSynthesize.textContent = dict.synthBtn;
  el.btnCandleMode.textContent = dict.candleBtn;
  el.lblSpeed.textContent = dict.speedLbl;
  el.btnDownloadAudio.textContent = dict.downloadBtn;
  if (!state.generatedScript) el.overlayTitle.textContent = dict.overlayTitle;
  el.overlayHint.textContent = dict.overlayHint;
  el.btnExitCandle.textContent = dict.exitCandle;

  renderThumbs();
  renderBookshelf();
  renderRainbowAges();
  renderLanguages();
  updateDock();
}

el.btnUiLang.addEventListener("click", () => {
  state.uiLang = state.uiLang === "zh" ? "en" : "zh";
  applyUiLanguage();
});

function voiceDisplayName() {
  const d = t();
  return { warm_mama: d.vMama, replicated_mama: d.vClone, bubble_piglet: d.vPiglet, brave_pup: d.vPup }[
    state.voiceChoice
  ] || d.vMama;
}

function updateDock() {
  const dict = t();
  const langLabel = dict.langNames[state.targetLang] || state.targetLang;
  const ageSuffix = state.uiLang === "en" ? `Ages ${state.ageBand}` : `${state.ageBand}岁`;
  const modeTag = state.dialogueMode === "podcast" ? ` · ${dict.modeDuo.replace(/^[^\s]+\s/, "")}` : "";

  if (state.sourceMode === "photo") {
    const cnt = state.uploadedImages.length;
    const prefix = state.uiLang === "en" ? (cnt > 0 ? `Book (${cnt}p)` : "Snap Book") : (cnt > 0 ? `自拍绘本(${cnt}页)` : "拍家里绘本");
    el.dockTitle.textContent = `${prefix} · ${ageSuffix} · ${langLabel}`;
    el.dockCoverImg.src = cnt > 0 ? state.uploadedImages[0].previewUrl : "/static/art/hero_bear_rainbow.jpg";
  } else {
    const book = state.stories.find((s) => s.id === state.selectedStoryId);
    const title = book ? dict.bookTitles[book.id] || book.short_title || book.title : "Story";
    el.dockTitle.textContent = `${title} · ${ageSuffix} · ${langLabel}`;
    if (book && book.cover) el.dockCoverImg.src = book.cover;
  }
  el.dockSub.textContent = `${dict.dockSafe} · ${voiceDisplayName()}${modeTag}`;
}

/* ---------------- Bootstrap ---------------- */
async function bootstrap() {
  try {
    const res = await fetch("/api/bootstrap");
    const data = await res.json();
    state.stories = data.stories || [];
    state.ageProfiles = data.age_profiles || {};
    state.languages = data.languages || {};
    state.maxImages = data.max_images || 20;
    if (data.consent_phrases) state.consentPhrases = data.consent_phrases;

    if (!data.api_key_configured) {
      el.apiStatusPill.textContent = "⚠️ GEMINI_API_KEY missing";
      el.apiStatusPill.classList.add("warn");
    } else {
      el.apiStatusPill.textContent = "✨ Gemini 4 · 3.8 TTS Live";
      el.apiStatusPill.classList.remove("warn");
    }

    applyUiLanguage();
  } catch {
    el.apiStatusPill.textContent = "⚠️ Offline";
    el.apiStatusPill.classList.add("warn");
  }
}

/* ---------------- Bookshelf ---------------- */
function renderBookshelf() {
  const dict = t();
  el.bookshelfRow.querySelectorAll(".starter-book-tile").forEach((n) => n.remove());
  el.btnCameraTile.classList.toggle("active", state.sourceMode === "photo");
  el.photoDrawer.classList.toggle("hidden", state.sourceMode !== "photo");

  state.stories.forEach((s) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSel = state.sourceMode === "shelf" && state.selectedStoryId === s.id;
    btn.className = `book-tile starter-book-tile ${isSel ? "active" : ""}`;
    const ageLabel = state.uiLang === "en" ? `${s.recommended_age}y` : `${s.recommended_age}岁`;
    const bookName = dict.bookTitles[s.id] || s.short_title || s.title;
    btn.innerHTML = `
      <img src="${s.cover}" alt="${bookName}" />
      <div class="book-caption">
        <span class="book-age-mini">${ageLabel}</span>
        <span class="book-name-mini">${bookName}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      state.sourceMode = "shelf";
      state.selectedStoryId = s.id;
      if (s.recommended_age && state.ageProfiles[s.recommended_age]) {
        state.ageBand = s.recommended_age;
        renderRainbowAges();
      }
      renderBookshelf();
      updateDock();
    });
    el.bookshelfRow.appendChild(btn);
  });
}

el.btnCameraTile.addEventListener("click", () => {
  state.sourceMode = "photo";
  renderBookshelf();
  updateDock();
});

/* ---------------- Photo Spread Compression ---------------- */
async function compressSpread(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Read error"));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Decode error"));
      img.onload = () => {
        const maxSide = 1600;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        const base64 = dataUrl.split(",")[1];
        const sizeKB = Math.round((base64.length * 3) / 4 / 1024);
        resolve({ mime_type: "image/jpeg", data: base64, previewUrl: dataUrl, sizeKB });
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handleImageFiles(fileList) {
  const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
  const remain = state.maxImages - state.uploadedImages.length;
  for (const file of files.slice(0, Math.max(0, remain))) {
    try {
      state.uploadedImages.push(await compressSpread(file));
    } catch (e) {
      console.error(e);
    }
  }
  renderThumbs();
  updateDock();
}

function renderThumbs() {
  const dict = t();
  el.thumbsGrid.innerHTML = "";
  const cnt = state.uploadedImages.length;
  el.camCountHint.textContent = cnt > 0 ? (state.uiLang === "en" ? `${cnt} pages` : `已选 ${cnt} 页`) : dict.camSub;
  if (cnt > 0) {
    const totalMB = (state.uploadedImages.reduce((a, b) => a + b.sizeKB, 0) / 1024).toFixed(2);
    el.photoCountRow.textContent =
      state.uiLang === "en"
        ? `${cnt} / ${state.maxImages} spreads ready (${totalMB} MB compressed)`
        : `已拍入 ${cnt} / ${state.maxImages} 页（压缩后 ${totalMB} MB）`;
  } else {
    el.photoCountRow.textContent = "";
  }
  state.uploadedImages.forEach((img, idx) => {
    const div = document.createElement("div");
    div.className = "thumb-item";
    div.innerHTML = `
      <img src="${img.previewUrl}" alt="P${idx + 1}" />
      <span class="thumb-p">P${idx + 1}</span>
      <button type="button" class="thumb-del">×</button>
    `;
    div.querySelector(".thumb-del").addEventListener("click", () => {
      state.uploadedImages.splice(idx, 1);
      renderThumbs();
      updateDock();
    });
    el.thumbsGrid.appendChild(div);
  });
}

el.dropzone.addEventListener("click", () => el.photoInput.click());
el.photoInput.addEventListener("change", (e) => {
  handleImageFiles(e.target.files);
  e.target.value = "";
});
el.dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  el.dropzone.classList.add("dragover");
});
el.dropzone.addEventListener("dragleave", () => el.dropzone.classList.remove("dragover"));
el.dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  el.dropzone.classList.remove("dragover");
  handleImageFiles(e.dataTransfer.files);
});

/* ---------------- Ages & 5 Languages ---------------- */
function renderRainbowAges() {
  const dict = t();
  el.rainbowAges.innerHTML = "";
  dict.ages.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `age-stone ${m.cls} ${state.ageBand === m.key ? "active" : ""}`;
    btn.innerHTML = `<span class="age-num">${m.num}</span><span class="age-tag">${m.tag}</span>`;
    btn.addEventListener("click", () => {
      state.ageBand = m.key;
      renderRainbowAges();
      updateDock();
    });
    el.rainbowAges.appendChild(btn);
  });
  const active = dict.ages.find((a) => a.key === state.ageBand);
  if (active) el.stageBadge.textContent = active.hint;
}

function renderLanguages() {
  const dict = t();
  el.langRibbon.querySelectorAll(".pill-btn").forEach((n) => n.remove());
  Object.values(state.languages).forEach((lang) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn ${state.targetLang === lang.code ? "active" : ""}`;
    btn.textContent = `${LANG_FLAGS[lang.code] || "🌍"} ${dict.langNames[lang.code] || lang.name_zh}`;
    btn.addEventListener("click", () => {
      state.targetLang = lang.code;
      renderLanguages();
      updateDock();
    });
    el.langRibbon.appendChild(btn);
  });
}

document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.dialogueMode = btn.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    updateDock();
  });
});

el.voiceMedallions.querySelectorAll(".medallion-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.voiceChoice = btn.dataset.voice;
    el.voiceMedallions.querySelectorAll(".medallion-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    el.replicationDrawer.classList.toggle("hidden", state.voiceChoice !== "replicated_mama");
    updateDock();
  });
});

/* ---------------- 24kHz Mono WAV Recorder (with Live Playback Preview!) ---------------- */
function encodeWav24kMono(float32Samples, inputSampleRate) {
  const targetRate = 24000;
  let samples = float32Samples;
  if (inputSampleRate !== targetRate) {
    const ratio = inputSampleRate / targetRate;
    const newLen = Math.round(float32Samples.length / ratio);
    samples = new Float32Array(newLen);
    for (let i = 0; i < newLen; i++) {
      samples[i] = float32Samples[Math.min(Math.floor(i * ratio), float32Samples.length - 1)];
    }
  }
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, targetRate, true);
  view.setUint32(28, targetRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  const blob = new Blob([buffer], { type: "audio/wav" });
  let binary = "";
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
  return { b64: btoa(binary), blobUrl: URL.createObjectURL(blob) };
}

async function toggleWavRecording(btnEl, statusEl, previewEl, key, idleTextKey) {
  if (state.activeRecorder) {
    const stop = state.activeRecorder.stop;
    state.activeRecorder = null;
    stop();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    statusEl.textContent = state.uiLang === "en" ? "⚠️ Mic requires HTTPS or localhost" : "⚠️ 请使用 HTTPS 或 127.0.0.1 访问以启用麦克风";
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") await ctx.resume();
    const src = ctx.createMediaStreamSource(stream);
    const proc = ctx.createScriptProcessor(4096, 1, 1);
    const chunks = [];
    let total = 0;
    const t0 = Date.now();
    proc.onaudioprocess = (e) => {
      const d = new Float32Array(e.inputBuffer.getChannelData(0));
      chunks.push(d);
      total += d.length;
      statusEl.textContent = `🔴 ${((Date.now() - t0) / 1000).toFixed(1)}s`;
    };
    src.connect(proc);
    proc.connect(ctx.destination);
    btnEl.textContent = t().stopRec;

    state.activeRecorder = {
      stop: () => {
        proc.disconnect();
        src.disconnect();
        stream.getTracks().forEach((tr) => tr.stop());
        const merged = new Float32Array(total);
        let p = 0;
        for (const c of chunks) {
          merged.set(c, p);
          p += c.length;
        }
        const wav = encodeWav24kMono(merged, ctx.sampleRate);
        const secs = (total / ctx.sampleRate).toFixed(1);
        ctx.close();
        state[key] = wav.b64;
        previewEl.src = wav.blobUrl;
        previewEl.classList.remove("hidden");
        btnEl.textContent = t()[idleTextKey];
        statusEl.textContent = `✅ ${secs}s`;
        el.btnCreateVoiceKey.disabled = !(state.sampleWavB64 && state.consentWavB64);
      },
    };
  } catch (err) {
    statusEl.textContent =
      state.uiLang === "en"
        ? `⚠️ Mic denied: ${err.message}`
        : `⚠️ 无法访问麦克风，请在浏览器地址栏允许麦克风权限`;
  }
}

el.btnRecSample.addEventListener("click", () =>
  toggleWavRecording(el.btnRecSample, el.sampleStatus, el.samplePreview, "sampleWavB64", "recSample")
);
el.btnRecConsent.addEventListener("click", () =>
  toggleWavRecording(el.btnRecConsent, el.consentStatus, el.consentPreview, "consentWavB64", "recConsent")
);

el.btnCreateVoiceKey.addEventListener("click", async () => {
  el.btnCreateVoiceKey.disabled = true;
  el.voiceKeyStatus.textContent = state.uiLang === "en" ? "⏳ Verifying voice & consent..." : "⏳ 正在核验声纹与授权语...";
  try {
    const res = await fetch("/api/voices/replicate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source_audio_b64: state.sampleWavB64,
        consent_audio_b64: state.consentWavB64,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Voice verification failed");
    state.replicatedVoiceKey = data.voice_key;
    localStorage.setItem("bearwhisper_mom_voice_key", data.voice_key);
    el.voiceKeyStatus.textContent = t().keySaved;
  } catch (err) {
    el.voiceKeyStatus.textContent = `❌ ${err.message}`;
  } finally {
    el.btnCreateVoiceKey.disabled = !(state.sampleWavB64 && state.consentWavB64);
  }
});

/* ---------------- Generate Script & Synthesize Audio ---------------- */
el.btnGenerateScript.addEventListener("click", async () => {
  if (state.sourceMode === "photo" && state.uploadedImages.length === 0) {
    showToast(
      el.scriptStatus,
      state.uiLang === "en" ? "Please upload at least 1 book photo or pick a story on the shelf." : "请先拍入绘本照片，或点选书架上的任意一本故事书。",
      "error"
    );
    return;
  }
  el.btnGenerateScript.disabled = true;
  el.btnGenerateScript.textContent = t().genBusy;
  showToast(
    el.scriptStatus,
    state.uiLang === "en"
      ? `🌿 Gemini 4 is weaving your Waldorf ages ${state.ageBand} bilingual story...`
      : `🌿 Gemini 4 正在编织 ${state.ageBand} 岁华德福多语故事...`,
    "info"
  );

  try {
    const body = {
      age_band: state.ageBand,
      target_lang: state.targetLang,
      dialogue_mode: state.dialogueMode,
      buddy_persona: state.voiceChoice === "brave_pup" ? "brave_pup" : "bubble_piglet",
      child_name: el.childNameInput.value.trim(),
    };
    if (state.sourceMode === "photo") {
      body.images = state.uploadedImages.map((i) => ({ mime_type: i.mime_type, data: i.data }));
    } else {
      body.story_id = state.selectedStoryId;
    }

    const res = await fetch("/api/generate-script", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Generation failed");

    state.generatedScript = data;
    hideToast(el.scriptStatus);
    renderReview(data);
    el.reviewSection.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    showToast(el.scriptStatus, `❌ ${err.message}`, "error");
  } finally {
    el.btnGenerateScript.disabled = false;
    el.btnGenerateScript.textContent = t().genBtn;
  }
});

function renderReview(script) {
  const dict = t();
  el.reviewSection.classList.remove("hidden");
  el.scriptTitle.textContent = `📖 ${script.title || "Story Script"}`;
  el.scriptSummary.textContent = script.source_summary || "";

  const g = script.waldorf_guardrail || {};
  el.guardrailStrip.innerHTML = `
    <span class="guard-badge">${g.faithful_to_source ? "✓" : "!"} ${dict.gFaithful}</span>
    <span class="guard-badge">${g.zero_lecturing ? "✓" : "!"} ${dict.gNoLecture}</span>
    <span class="guard-badge">${g.age_appropriate_rhythm ? "✓" : "!"} ${state.ageBand}${dict.gRhythm}</span>
    <span class="guard-badge">${g.bedtime_calm ? "✓" : "!"} ${dict.gCalm}</span>
  `;

  el.turnsList.innerHTML = "";
  (script.turns || []).forEach((turn, idx) => {
    const div = document.createElement("div");
    div.className = "turn-bubble";
    const spk = turn.speaker === "Buddy" ? (state.uiLang === "en" ? "🐾 Woodland Friend" : "🐾 森林伙伴") : (state.uiLang === "en" ? "👩‍👧 Narrator" : "👩‍👧 讲述人");
    div.innerHTML = `
      <div class="turn-head"><strong>#${idx + 1} ${spk}</strong><span>${turn.style || ""}</span></div>
      <textarea class="turn-edit">${turn.text}</textarea>
    `;
    div.querySelector("textarea").addEventListener("input", (e) => {
      state.generatedScript.turns[idx].text = e.target.value;
    });
    el.turnsList.appendChild(div);
  });
}

el.btnSynthesize.addEventListener("click", async () => {
  if (!state.generatedScript?.turns?.length) return;
  if (state.voiceChoice === "replicated_mama" && !state.replicatedVoiceKey) {
    showToast(
      el.audioStatus,
      state.uiLang === "en" ? "Please complete Mom's 2-step voice verification above or pick another voice." : "请先完成上方两步声纹授权，或改选其他温柔声线。",
      "error"
    );
    return;
  }
  el.btnSynthesize.disabled = true;
  showToast(
    el.audioStatus,
    state.uiLang === "en"
      ? "🔊 Gemini 3.8 Flash TTS is recording tonight's bedtime story (~15–30s)..."
      : "🔊 Gemini 3.8 Flash TTS 正在轻声录制今晚的故事（约 15–30 秒）...",
    "info"
  );

  try {
    const res = await fetch("/api/synthesize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        turns: state.generatedScript.turns,
        voice_choice: state.voiceChoice,
        dialogue_mode: state.dialogueMode,
        replicated_voice_key: state.replicatedVoiceKey || null,
      }),
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || "Synthesis failed");
    }
    const blob = await res.blob();
    if (state.audioBlobUrl) URL.revokeObjectURL(state.audioBlobUrl);
    state.audioBlobUrl = URL.createObjectURL(blob);

    el.audioPlayer.src = state.audioBlobUrl;
    el.audioPlayer.playbackRate = parseFloat(el.speedSelect.value);
    el.btnDownloadAudio.href = state.audioBlobUrl;
    el.btnDownloadAudio.download = `${(state.generatedScript.title || "bearwhisper").replace(/\s+/g, "_")}.wav`;
    el.playerTitle.textContent = state.generatedScript.title || "Tonight's Story";
    el.overlayTitle.textContent = state.generatedScript.title || t().overlayTitle;

    hideToast(el.audioStatus);
    el.playerStrip.classList.remove("hidden");
    el.playerStrip.scrollIntoView({ behavior: "smooth", block: "center" });
    el.audioPlayer.play().catch(() => {});
  } catch (err) {
    showToast(el.audioStatus, `❌ ${err.message}`, "error");
  } finally {
    el.btnSynthesize.disabled = false;
  }
});

/* ---------------- Bedtime Overlay ---------------- */
el.speedSelect.addEventListener("change", () => {
  el.audioPlayer.playbackRate = parseFloat(el.speedSelect.value);
});

const openNight = () => el.bedtimeOverlay.classList.remove("hidden");
const closeNight = () => el.bedtimeOverlay.classList.add("hidden");
el.btnCandleMode.addEventListener("click", openNight);
el.btnTopNight.addEventListener("click", openNight);
el.btnDockNight.addEventListener("click", openNight);
el.btnExitCandle.addEventListener("click", closeNight);

el.candlePlayBtn.addEventListener("click", () => {
  if (!el.audioPlayer.src) return;
  if (el.audioPlayer.paused) el.audioPlayer.play();
  else el.audioPlayer.pause();
});

bootstrap();
