/* AI Model Explorer — language engine.
   Each language pack is in lang-xx.js and adds itself to I18N.
   English UI text lives here. Cards, cost list and static text use tr(). */

const I18N = {};

const LANG_META = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "pt", name: "Português" },
  { code: "zh", name: "中文" },
];

I18N.en = {
  ui: {
    title: "AI Model Explorer — Find the right AI model for your task",
    metaDesc: "Browse popular AI models for chat, images, video, code, and audio. Search by name or by what you want to do.",
    brand: "AI Model Explorer",
    navModels: "Models",
    navCosts: "Costs",
    navChoose: "How to choose",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    langLabel: "Language",
    eyebrow: "Model directory",
    heroTitle1: "Find the right AI model",
    heroTitle2: "for your task",
    lede: "A clear list of popular AI models for writing, images, video, code, and sound. Search by name or by what you want to do.",
    searchPlaceholder: "Search: image, coding, voice, open weights…",
    searchAria: "Search models",
    clear: "Clear",
    tryLabel: "Try:",
    qImage: "images",
    qCode: "coding",
    qVideo: "video",
    qVoice: "voice",
    qMusic: "music",
    qOpen: "open weights",
    countShowing: "Showing {n} of {t} models",
    countNone: "No models found",
    noModelsTitle: "No models found",
    emptyHint: "Try a different word, or clear the filters.",
    emptyQuery: "No models match \"{q}\"{where}. Try a different word, or clear the filters.",
    emptyNone: "No models{where}. Clear the filters to see all models.",
    inCat: " in {cat}",
    clearFilters: "Clear filters",
    visit: "Visit official site",
    reviews: "{count} reviews",
    ratedAria: "Rated {score} out of 5 from {count} reviews on {source}",
    tokensFmt: "{v} tokens",
    ariaTokens: "{v} million tokens per month",
    costEyebrow: "Cost estimator",
    costTitle: "Estimate your monthly API cost",
    costLede: "Slide your monthly token use. Each price is the model's public API list price per 1 million tokens.",
    inLabel: "Input tokens per month",
    outLabel: "Output tokens per month",
    inHelp: "Text you send to the model.",
    outHelp: "Text the model writes back.",
    costSub1: "Models priced per token, cheapest first",
    costNote: "These are list prices for API use, not chat subscriptions. Prices can change, so check the pricing link first. Images and video usually cost more than text, because they are not billed per token.",
    costSub2: "Other models: not charged per token",
    perMonth: "per month",
    priceIn: "{v} input",
    priceOut: "{v} output",
    perMillion: "per 1M tokens",
    pricing: "pricing",
    chooseTitle: "How to choose a model",
    chooseLede: "Four quick checks before you sign up or pay.",
    tip1Title: "Start with the task",
    tip1Text: "Pick the job first: writing, images, video, code, or sound. Then compare models in that group.",
    tip2Title: "Check the price",
    tip2Text: "Many tools have a free plan. Paid plans add more use, better models, or team features.",
    tip3Title: "Think about privacy",
    tip3Text: "Do not put private data in a tool you do not trust. Self-hosted models keep data on your own machine.",
    tip4Title: "Try open weights",
    tip4Text: "Open models can be run or changed by anyone. They are good for custom work and tight budgets.",
    noteText: "AI models change fast. Names, prices, features, and ratings can move. Ratings come from public review sites and app stores (G2, Google Play, App Store, Product Hunt). Always check the official site before you decide.",
    foot1: "AI Model Explorer — a simple guide to AI models.",
    foot2: "Model names, logos, and trademarks belong to their owners. Brand icons from LobeHub Icons (MIT).",
    cat_all: "All models",
    cat_chat: "Chat & reasoning",
    cat_image: "Images",
    cat_video: "Video",
    cat_code: "Code",
    cat_audio: "Audio & music",
  },
  notes: {
    gemini: "prompts up to 200K tokens",
    deepseek: "peak rate; off-peak is half",
    llama: "hosted by Groq, not Meta",
  },
};

let LANG = "en";
(function pickLang() {
  try {
    const saved = localStorage.getItem("ame-lang");
    if (saved && LANG_META.some((l) => l.code === saved)) {
      LANG = saved;
      return;
    }
    const nav = (navigator.language || "en").toLowerCase().split("-")[0];
    if (LANG_META.some((l) => l.code === nav)) LANG = nav;
  } catch (e) {}
})();

function pack() {
  return I18N[LANG] || {};
}

function tr(key, vars) {
  const p = pack();
  let s = p.ui && p.ui[key] != null ? p.ui[key] : I18N.en.ui[key] != null ? I18N.en.ui[key] : key;
  if (vars) {
    for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  }
  return s;
}

function trDesc(name, fallback) {
  const d = pack().desc;
  return (d && d[name]) || fallback;
}

function trTag(tag) {
  const t = pack().tags;
  return (t && t[tag]) || tag;
}

function trOpen(open, fallback) {
  const o = pack().open;
  return (o && o[open]) || fallback;
}

function trCat(cat, fallback) {
  const u = pack().ui;
  return (u && u["cat_" + cat]) || fallback;
}

function trOther(name, fallback) {
  const o = pack().other;
  return (o && o[name]) || fallback;
}

function trNote(id) {
  const n = pack().notes;
  return (n && n[id]) || I18N.en.notes[id] || "";
}

function applyStatic() {
  document.documentElement.lang = LANG === "zh" ? "zh-CN" : LANG;
  document.title = tr("title");
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", tr("metaDesc"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = tr(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", tr(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", tr(el.dataset.i18nAria));
  });

  const sel = document.getElementById("lang-select");
  if (sel) sel.setAttribute("aria-label", tr("langLabel"));

  if (typeof window.ameThemeLabels === "function") window.ameThemeLabels();
}

document.addEventListener("DOMContentLoaded", function () {
  const sel = document.getElementById("lang-select");
  if (sel) {
    sel.innerHTML = LANG_META.map((l) => `<option value="${l.code}">${l.name}</option>`).join("");
    sel.value = LANG;
    sel.addEventListener("change", function () {
      LANG = sel.value;
      try {
        localStorage.setItem("ame-lang", LANG);
      } catch (e) {}
      applyStatic();
      if (typeof buildChips === "function") buildChips();
      if (typeof render === "function") render();
      if (typeof renderCosts === "function") renderCosts();
    });
  }
  applyStatic();
  if (typeof render === "function") render();
  if (typeof renderCosts === "function") renderCosts();
});
