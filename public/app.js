/* AI Model Explorer — model list and simple search / filter */

const CATEGORIES = [
  { id: "all", label: "All models" },
  { id: "chat", label: "Chat & reasoning" },
  { id: "image", label: "Images" },
  { id: "video", label: "Video" },
  { id: "code", label: "Code" },
  { id: "audio", label: "Audio & music" },
];

const OPEN_LABEL = {
  open: "Open weights",
  partial: "Partly open",
  closed: "Proprietary",
};

const MODELS = [
  /* Chat & reasoning */
  {
    name: "ChatGPT", maker: "OpenAI", cat: "chat", open: "closed",
    color: "#0f9d76", icon: "openai", url: "https://chatgpt.com",
    desc: "A general assistant for writing, analysis, and problem solving.",
    tags: ["writing", "assistant", "reasoning"],
    rating: { score: 4.6, count: "6,602", source: "G2" },
  },
  {
    name: "Claude", maker: "Anthropic", cat: "chat", open: "closed",
    color: "#cc6a45", icon: "claude", url: "https://claude.ai",
    desc: "Strong at long documents, careful analysis, and coding.",
    tags: ["writing", "long documents", "reasoning"],
    rating: { score: 4.7, count: "3,111", source: "G2" },
  },
  {
    name: "Gemini", maker: "Google", cat: "chat", open: "closed",
    color: "#4f6ef7", icon: "gemini", url: "https://gemini.google.com",
    desc: "Google's assistant, linked to Search and Workspace.",
    tags: ["assistant", "research", "images"],
    rating: { score: 4.4, count: "3,628", source: "G2" },
  },
  {
    name: "Grok", maker: "xAI", cat: "chat", open: "closed",
    color: "#1f2937", icon: "grok", url: "https://grok.com",
    desc: "An assistant from xAI with access to current posts on X.",
    tags: ["assistant", "real time", "social"],
    rating: { score: 4.2, count: "66", source: "G2" },
  },
  {
    name: "DeepSeek", maker: "DeepSeek", cat: "chat", open: "open",
    color: "#4d6bfe", icon: "deepseek", url: "https://www.deepseek.com",
    desc: "Reasoning and chat models with open weights, at low cost.",
    tags: ["reasoning", "low cost", "math", "self hosted"],
    rating: { score: 4.4, count: "19", source: "G2" },
  },
  {
    name: "Llama", maker: "Meta", cat: "chat", open: "open",
    color: "#0866ff", icon: "meta", url: "https://www.llama.com",
    desc: "Open models you can run, fine-tune, or build on yourself.",
    tags: ["chat", "self hosted", "custom"],
    rating: { score: 4.6, count: "3.15M", source: "Google Play" },
  },
  {
    name: "Mistral", maker: "Mistral AI", cat: "chat", open: "partial",
    color: "#e8590c", icon: "mistral", url: "https://mistral.ai",
    desc: "Efficient models from Europe; many sizes are released openly.",
    tags: ["chat", "self hosted", "europe"],
    rating: { score: 4.6, count: "36.7K", source: "Google Play" },
  },
  {
    name: "Qwen", maker: "Alibaba", cat: "chat", open: "open",
    color: "#6d4aff", icon: "qwen", url: "https://qwen.ai",
    desc: "A large family of open models in many sizes and languages.",
    tags: ["chat", "self hosted", "multilingual"],
    rating: { score: 4.6, count: "205K", source: "Google Play" },
  },

  /* Images */
  {
    name: "Midjourney", maker: "Midjourney", cat: "image", open: "closed",
    color: "#334155", icon: "midjourney", url: "https://www.midjourney.com",
    desc: "Artful, high-quality images from short text prompts.",
    tags: ["art", "illustration", "prompts"],
    rating: { score: 4.2, count: "306", source: "G2" },
  },
  {
    name: "GPT Image", maker: "OpenAI", cat: "image", open: "closed",
    color: "#e0562b", icon: "dalle", url: "https://openai.com",
    desc: "Creates and edits pictures from text, right inside ChatGPT.",
    tags: ["editing", "text in images"],
    rating: { score: 4.1, count: "65", source: "G2" },
  },
  {
    name: "Stable Diffusion", maker: "Stability AI", cat: "image", open: "open",
    color: "#9333ea", icon: "stability", url: "https://stability.ai",
    desc: "Open image models you can run on your own computer.",
    tags: ["self hosted", "custom"],
    rating: { score: 4.3, count: "10", source: "G2" },
  },
  {
    name: "FLUX", maker: "Black Forest Labs", cat: "image", open: "partial",
    color: "#0284c7", icon: "flux", url: "https://bfl.ai",
    desc: "Fast, realistic image models; some versions are open.",
    tags: ["fast", "realistic"],
    rating: { score: 5.0, count: "5", source: "Product Hunt" },
  },
  {
    name: "Ideogram", maker: "Ideogram", cat: "image", open: "closed",
    color: "#e0447c", icon: "ideogram", url: "https://ideogram.ai",
    desc: "Good at images with readable text, logos, and posters.",
    tags: ["text in images", "logos", "posters"],
    rating: { score: 4.3, count: "3", source: "G2" },
  },
  {
    name: "Adobe Firefly", maker: "Adobe", cat: "image", open: "closed",
    color: "#e02424", icon: "firefly", url: "https://firefly.adobe.com",
    desc: "Image tools built for commercial and design work.",
    tags: ["commercial", "design"],
    rating: { score: 4.3, count: "595", source: "G2" },
  },

  /* Video */
  {
    name: "Sora", maker: "OpenAI", cat: "video", open: "closed",
    color: "#475569", icon: "sora", url: "https://sora.com",
    desc: "Makes realistic video clips from text or images.",
    tags: ["storytelling", "realistic"],
    rating: { score: 4.0, count: "64", source: "G2" },
  },
  {
    name: "Veo", maker: "Google DeepMind", cat: "video", open: "closed",
    color: "#3b6fe0", icon: "google", url: "https://deepmind.google/models/veo/",
    desc: "Generates video with sound in Google's AI tools.",
    tags: ["sound", "realistic"],
    rating: { score: 4.0, count: "59.8K", source: "Google Play" },
  },
  {
    name: "Runway", maker: "Runway", cat: "video", open: "closed",
    color: "#15803d", icon: "runway", url: "https://runwayml.com",
    desc: "A video studio for generating, editing, and adding effects.",
    tags: ["editing", "effects"],
    rating: { score: 4.2, count: "178", source: "G2" },
  },
  {
    name: "Kling", maker: "Kuaishou", cat: "video", open: "closed",
    color: "#7c3aed", icon: "kling", url: "https://klingai.com",
    desc: "Produces smooth, realistic video from text and pictures.",
    tags: ["motion", "realistic"],
    rating: { score: 4.5, count: "718K", source: "Google Play" },
  },
  {
    name: "Dream Machine", maker: "Luma AI", cat: "video", open: "closed",
    color: "#db2777", icon: "luma", url: "https://lumalabs.ai/dream-machine",
    desc: "Turns text and images into short video clips.",
    tags: ["quick clips", "image to video"],
    rating: { score: 4.5, count: "1.8K", source: "App Store" },
  },

  /* Code */
  {
    name: "GitHub Copilot", maker: "GitHub", cat: "code", open: "closed",
    color: "#24292f", icon: "copilot", url: "https://github.com/features/copilot",
    desc: "AI help for code completion, chat, and reviews on GitHub.",
    tags: ["coding", "autocomplete", "editor"],
    rating: { score: 4.4, count: "405", source: "G2" },
  },
  {
    name: "Claude Code", maker: "Anthropic", cat: "code", open: "closed",
    color: "#b4532a", icon: "claudecode", url: "https://www.claude.com/product/claude-code",
    desc: "An agent that writes code from your terminal or editor.",
    tags: ["coding", "terminal", "agents"],
    rating: { score: 4.7, count: "638", source: "G2" },
  },
  {
    name: "Cursor", maker: "Anysphere", cat: "code", open: "closed",
    color: "#111827", icon: "cursor", url: "https://cursor.com",
    desc: "An AI-first code editor that can change many files at once.",
    tags: ["coding", "editor", "large changes"],
    rating: { score: 4.6, count: "337", source: "G2" },
  },
  {
    name: "Codex", maker: "OpenAI", cat: "code", open: "closed",
    color: "#0b7f74", icon: "codex", url: "https://openai.com/codex",
    desc: "A coding agent that writes, reviews, and fixes code.",
    tags: ["coding", "agents", "review"],
    rating: { score: 4.7, count: "25", source: "G2" },
  },
  {
    name: "OpenHands", maker: "All Hands AI", cat: "code", open: "open",
    color: "#be123c", icon: "openhands", url: "https://all-hands.dev",
    desc: "An open-source coding agent you can run on your own machine.",
    tags: ["coding", "open source", "self hosted"],
    rating: { score: 4.3, count: "37", source: "G2" },
  },

  /* Audio & music */
  {
    name: "ElevenLabs", maker: "ElevenLabs", cat: "audio", open: "closed",
    color: "#3730a3", icon: "elevenlabs", url: "https://elevenlabs.io",
    desc: "Natural text to speech, voice cloning, and dubbing.",
    tags: ["voice", "speech", "voice cloning"],
    rating: { score: 4.5, count: "1,351", source: "G2" },
  },
  {
    name: "Suno", maker: "Suno", cat: "audio", open: "closed",
    color: "#d97706", icon: "suno", url: "https://suno.com",
    desc: "Creates full songs with vocals from a text prompt.",
    tags: ["music", "songs", "vocals"],
    rating: { score: 4.4, count: "288", source: "G2" },
  },
  {
    name: "Whisper", maker: "OpenAI", cat: "audio", open: "open",
    color: "#0369a1", icon: "openai", url: "https://github.com/openai/whisper",
    desc: "An open speech-to-text model for transcripts and captions.",
    tags: ["transcription", "speech", "self hosted", "open source"],
    rating: { score: 4.4, count: "52", source: "G2" },
  },
  {
    name: "Udio", maker: "Udio", cat: "audio", open: "closed",
    color: "#be185d", icon: "udio", url: "https://www.udio.com",
    desc: "Makes songs and music clips with fine control over style.",
    tags: ["music", "songs", "remix"],
    rating: { score: 4.2, count: "3.8K", source: "App Store" },
  },
];

/* Elements */
const grid = document.getElementById("grid");
const chips = document.getElementById("chips");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const emptyText = document.getElementById("empty-text");
const searchInput = document.getElementById("search");
const searchForm = document.getElementById("search-form");
const clearBtn = document.getElementById("clear-search");
const resetBtn = document.getElementById("reset");

let activeCat = "all";
let query = "";

/* Helpers */
function catLabel(id) {
  const c = CATEGORIES.find((c) => c.id === id);
  return c ? c.label : "";
}

function mix(hex, target, t) {
  const h = hex.replace("#", "");
  const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  const tr = target === "white" ? [255, 255, 255] : [0, 0, 0];
  const out = c.map((v, i) => Math.round(v + (tr[i] - v) * t));
  return "#" + out.map((v) => v.toString(16).padStart(2, "0")).join("");
}

function matches(m, q) {
  if (!q) return true;
  const hay = [
    m.name,
    m.maker,
    m.desc,
    trDesc(m.name, ""),
    ...m.tags,
    ...m.tags.map(trTag),
    OPEN_LABEL[m.open],
    trOpen(m.open, ""),
    catLabel(m.cat),
    trCat(m.cat, ""),
    m.open === "open" ? "open source" : "",
    m.open === "open" ? trTag("open source") : "",
  ]
    .join(" ")
    .toLowerCase();
  return q
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

function ratingHTML(m) {
  const r = m.rating;
  if (!r) return "";
  const pct = Math.max(0, Math.min(100, (r.score / 5) * 100));
  const aria = tr("ratedAria", { score: r.score.toFixed(1), count: r.count, source: r.source });
  return `
    <p class="rating" title="${aria}">
      <span class="stars" aria-hidden="true" style="--pct:${pct}%">★★★★★<span class="stars-on">★★★★★</span></span>
      <strong>${r.score.toFixed(1)}</strong>
      <span>${tr("reviews", { count: r.count })} · ${r.source}</span>
    </p>`;
}

function cardHTML(m, i) {
  const tagBg = mix(m.color, "white", 0.86);
  const tagFg = mix(m.color, "black", 0.28);
  const tint = mix(m.color, "white", 0.9);
  const edge = mix(m.color, "white", 0.8);
  const ic = ICONS[m.icon];
  return `
  <article class="card" style="--c:${m.color};animation-delay:${Math.min(i, 11) * 35}ms">
    <div class="card-top">
      <span class="avatar${ic && ic.mono ? " mono" : ""}" style="--tint:${tint};--edge:${edge};--logo:${m.color}" aria-hidden="true">${iconHTML(m.icon)}</span>
      <div class="title">
        <h3>${m.name}</h3>
        <p class="maker">${m.maker}</p>
      </div>
      <span class="badge ${m.open}">${trOpen(m.open, OPEN_LABEL[m.open])}</span>
    </div>
    ${ratingHTML(m)}
    ${domainsHTML(m)}
    <p class="desc">${trDesc(m.name, m.desc)}</p>
    <ul class="tags" aria-label="Tags">
      <li class="tag" style="background:${tagBg};color:${tagFg}">${trCat(m.cat, catLabel(m.cat))}</li>
      ${m.tags.map((t) => `<li class="tag">${trTag(t)}</li>`).join("")}
    </ul>
    <a class="visit" href="${m.url}" target="_blank" rel="noopener noreferrer">
      ${tr("visit")}
      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
        <path d="M6 3h7v7M13 3 3 13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </a>
  </article>`;
}

function buildChips() {
  chips.innerHTML = CATEGORIES.map((c) => {
    const n = c.id === "all" ? MODELS.length : MODELS.filter((m) => m.cat === c.id).length;
    return `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="false">${trCat(c.id, c.label)}<span class="chip-n">${n}</span></button>`;
  }).join("");
}

function render() {
  const q = query.trim().toLowerCase();
  const list = MODELS.filter(
    (m) => (activeCat === "all" || m.cat === activeCat) && matches(m, q)
  );

  grid.innerHTML = list.map(cardHTML).join("");
  grid.hidden = list.length === 0;
  empty.hidden = list.length !== 0;

  if (list.length === 0) {
    const where = activeCat === "all" ? "" : tr("inCat", { cat: trCat(activeCat, catLabel(activeCat)) });
    emptyText.textContent =
      query.trim() !== ""
        ? tr("emptyQuery", { q: query.trim(), where })
        : tr("emptyNone", { where });
  }

  count.textContent =
    list.length === 0
      ? tr("countNone")
      : tr("countShowing", { n: list.length, t: MODELS.length });

  chips.querySelectorAll(".chip").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.cat === activeCat));
  });

  clearBtn.hidden = query === "";
}

function clearFilters() {
  activeCat = "all";
  query = "";
  searchInput.value = "";
  render();
}

/* Events */
chips.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  activeCat = btn.dataset.cat;
  render();
});

searchInput.addEventListener("input", () => {
  query = searchInput.value;
  render();
});

searchForm.addEventListener("submit", (e) => e.preventDefault());

clearBtn.addEventListener("click", () => {
  query = "";
  searchInput.value = "";
  render();
  searchInput.focus();
});

resetBtn.addEventListener("click", () => {
  clearFilters();
  searchInput.focus();
});

document.querySelectorAll(".quick-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCat = "all";
    query = btn.dataset.q;
    searchInput.value = btn.dataset.q;
    render();
    document.getElementById("models").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

document.addEventListener("keydown", (e) => {
  const tag = (e.target.tagName || "").toLowerCase();
  const typing = tag === "input" || tag === "textarea";

  if (e.key === "/" && !typing) {
    e.preventDefault();
    searchInput.focus();
  }

  if (e.key === "Escape" && document.activeElement === searchInput) {
    if (searchInput.value) {
      query = "";
      searchInput.value = "";
      render();
    } else {
      searchInput.blur();
    }
  }
});

/* Start */
buildChips();
render();
