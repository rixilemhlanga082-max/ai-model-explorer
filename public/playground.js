/* AI Model Explorer — side-by-side playground.
   Streams answers from OpenRouter with the visitor's own API key.
   The key is kept in this browser only. Sample mode streams fixed text. */

const PG_API = "https://openrouter.ai/api/v1/chat/completions";
const PG_MODELS_URL = "https://openrouter.ai/api/v1/models";
const PG_KEY_STORAGE = "ame-or-key";
const PG_COLORS = ["#6250ff", "#0e9d76", "#e8590c"];
const PG_DEFAULT_MODELS = ["openai/gpt-5.2", "google/gemini-3.1-flash-lite"];

let pgModels = PG_DEFAULT_MODELS.slice();
let pgAvailable = [];
let pgPanels = [];
let pgAbort = null;
let pgSampleTimers = [];
let pgRunning = false;
let pgActive = 0;

let panesEl, datalistEl, keyInput, keyStatus, promptEl, runBtn, stopBtn, sampleBtn, addBtn, msgEl;

function pgStoredKey() {
  try {
    return localStorage.getItem(PG_KEY_STORAGE) || "";
  } catch (e) {
    return "";
  }
}

function pgSetMsg(text) {
  if (msgEl) msgEl.textContent = text || "";
}

function pgSetState(pane, key, isError) {
  pane.state.textContent = pgT(key);
  pane.el.classList.toggle("is-error", !!isError);
}

function pgBuildPanes() {
  panesEl.innerHTML = "";
  pgPanels = pgModels.map(function (m, i) {
    const el = document.createElement("div");
    el.className = "pg-pane";
    el.style.setProperty("--c", PG_COLORS[i % PG_COLORS.length]);
    el.innerHTML =
      '<div class="pg-pane-top"><strong></strong><button type="button" class="pg-x" data-act="remove"></button></div>' +
      '<input class="pg-model" list="pg-models" spellcheck="false" autocomplete="off">' +
      '<div class="pg-out"></div>' +
      '<div class="pg-foot"><span class="pg-badge" hidden></span><span class="pg-state"></span></div>';

    const input = el.querySelector(".pg-model");
    const rm = el.querySelector(".pg-x");
    const badge = el.querySelector(".pg-badge");
    const pane = {
      el: el,
      input: input,
      out: el.querySelector(".pg-out"),
      state: el.querySelector(".pg-state"),
      badge: badge,
    };

    el.querySelector("strong").textContent = pgT("paneTitle", { n: i + 1 });
    rm.textContent = pgT("remove");
    rm.hidden = pgModels.length < 3;
    rm.addEventListener("click", function () {
      if (pgPanels.length > 2 && !pgRunning) {
        pgModels.splice(i, 1);
        pgBuildPanes();
      }
    });
    input.value = m;
    input.placeholder = pgT("modelPlaceholder");
    input.setAttribute("aria-label", pgT("paneTitle", { n: i + 1 }));
    input.addEventListener("input", function () {
      pgModels[i] = input.value;
    });
    badge.textContent = pgT("sampleBadge");
    pgSetState(pane, "ready");
    panesEl.appendChild(el);
    return pane;
  });
  if (addBtn) addBtn.hidden = pgPanels.length >= 3;
}

function pgSetBusy(busy) {
  pgRunning = busy;
  runBtn.disabled = busy;
  sampleBtn.disabled = busy;
  addBtn.disabled = busy;
  promptEl.disabled = busy;
  keyInput.disabled = busy;
  stopBtn.hidden = !busy;
  pgPanels.forEach(function (p) {
    p.input.disabled = busy;
    const rm = p.el.querySelector(".pg-x");
    if (rm) rm.disabled = busy;
  });
}

function pgStopAll() {
  if (pgAbort) {
    pgAbort.abort();
    pgAbort = null;
  }
  pgSampleTimers.forEach(clearInterval);
  pgSampleTimers = [];
  pgPanels.forEach(function (p) {
    if (p.state.textContent === pgT("waiting") || p.state.textContent === pgT("streaming")) {
      pgSetState(p, "stopped");
    }
  });
  pgActive = 0;
  if (pgRunning) pgSetBusy(false);
}

function pgFillDatalist() {
  datalistEl.innerHTML = pgAvailable
    .slice(0, 500)
    .map(function (id) {
      return '<option value="' + id.replace(/"/g, "&quot;") + '"></option>';
    })
    .join("");
}

function pgPickModel(i, ids) {
  const prefs = i === 0
    ? ["openai/gpt-5.2", "anthropic/claude-sonnet-5-6"]
    : i === 1
      ? ["google/gemini-3.1-flash-lite", "meta-llama/llama-3.3-70b-instruct"]
      : ["anthropic/claude-sonnet-5-6", "x-ai/grok-4.7"];
  for (const p of prefs) if (ids.indexOf(p) !== -1) return p;
  const prefixes = i === 0 ? ["openai/", "anthropic/"] : i === 1 ? ["google/", "meta-llama/", "deepseek/"] : ["x-ai/", "mistralai/", "qwen/"];
  for (const pre of prefixes) {
    const hit = ids.find(function (id) { return id.indexOf(pre) === 0 && !/:free$/.test(id); });
    if (hit) return hit;
  }
  return ids[i] || ids[0];
}

async function pgLoadModels() {
  try {
    const res = await fetch(PG_MODELS_URL);
    if (!res.ok) return;
    const j = await res.json();
    const ids = (j.data || []).map(function (m) { return m.id; }).filter(Boolean).sort();
    if (!ids.length) return;
    pgAvailable = ids;
    pgFillDatalist();
    if (pgRunning) return;
    pgPanels.forEach(function (p, i) {
      const v = p.input.value.trim();
      if (!ids.includes(v)) {
        const pick = pgPickModel(i, ids);
        p.input.value = pick;
        pgModels[i] = pick;
      }
    });
  } catch (e) {
    /* keep the default model names when the list cannot be loaded */
  }
}

/* ---------- real streaming ---------- */

async function pgStreamOne(pane, model, prompt, key, signal) {
  pane.out.textContent = "";
  pane.badge.hidden = true;
  pane.el.classList.remove("is-error");
  if (!model) {
    pane.state.textContent = pgT("errPrefix").trim();
    pane.el.classList.add("is-error");
    pane.out.textContent = pgT("modelPlaceholder");
    return;
  }
  pgSetState(pane, "waiting");
  try {
    const res = await fetch(PG_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + key,
        "X-Title": "AI Model Explorer",
      },
      body: JSON.stringify({ model: model, stream: true, messages: [{ role: "user", content: prompt }] }),
      signal: signal,
    });

    if (!res.ok) {
      let msg = "HTTP " + res.status;
      const raw = await res.text();
      try {
        const j = JSON.parse(raw);
        if (j.error && j.error.message) msg = j.error.message;
        else if (j.message) msg = j.message;
      } catch (e) {
        if (raw) msg = raw.slice(0, 200);
      }
      throw new Error(msg);
    }

    pgSetState(pane, "streaming");

    if (!res.body) {
      const j = await res.json();
      const ch = j.choices && j.choices[0];
      const text = (ch && ch.message && ch.message.content) || "";
      pane.out.textContent = text;
      pgSetState(pane, "done");
      return;
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    let full = "";
    while (true) {
      const r = await reader.read();
      if (r.done) break;
      buf += dec.decode(r.value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop();
      for (const raw of lines) {
        const line = raw.trim();
        if (line.indexOf("data:") !== 0) continue;
        const data = line.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        let j;
        try {
          j = JSON.parse(data);
        } catch (e) {
          continue;
        }
        if (j.error) throw new Error(j.error.message || "stream error");
        const ch = j.choices && j.choices[0];
        const delta = ch && ch.delta && ch.delta.content;
        if (delta) {
          full += delta;
          pane.out.textContent = full;
          pane.out.scrollTop = pane.out.scrollHeight;
        }
      }
    }
    pgSetState(pane, "done");
  } catch (err) {
    if (err && err.name === "AbortError") {
      pgSetState(pane, "stopped");
      return;
    }
    const msg = err && err.message ? err.message : String(err);
    pane.out.textContent += (pane.out.textContent ? "\n\n" : "") + pgT("errPrefix") + msg;
    pane.el.classList.add("is-error");
    pane.state.textContent = pgT("errPrefix").trim();
  }
}

async function pgRunReal() {
  const key = keyInput.value.trim();
  const prompt = promptEl.value.trim();
  if (!prompt) {
    pgSetMsg(pgT("emptyPrompt"));
    promptEl.focus();
    return;
  }
  if (!key) {
    pgSetMsg(pgT("noKey"));
    keyInput.focus();
    return;
  }
  pgSetMsg("");
  pgSetBusy(true);
  pgAbort = new AbortController();
  const signal = pgAbort.signal;
  const jobs = pgPanels.map(function (p) {
    return pgStreamOne(p, p.input.value.trim(), prompt, key, signal);
  });
  await Promise.all(jobs);
  if (pgRunning) {
    pgAbort = null;
    pgSetBusy(false);
  }
}

/* ---------- sample mode (fixed text, clearly labelled) ---------- */

function pgFinishOne() {
  pgActive -= 1;
  if (pgActive <= 0) {
    pgActive = 0;
    pgSampleTimers.forEach(clearInterval);
    pgSampleTimers = [];
    if (pgRunning) pgSetBusy(false);
  }
}

function pgRunSample() {
  pgSetMsg("");
  pgSetBusy(true);
  pgActive = pgPanels.length;
  promptEl.value = pgT("samplePrompt");
  pgPanels.forEach(function (pane, i) {
    pane.out.textContent = "";
    pane.el.classList.remove("is-error");
    pane.badge.hidden = false;
    pgSetState(pane, "streaming");
    const words = pgT("sample" + (i + 1)).split(/(\s+)/);
    let w = 0;
    let acc = "";
    let ended = false;
    const timer = setInterval(function () {
      for (let k = 0; k < 3 && w < words.length; k++, w++) acc += words[w];
      pane.out.textContent = acc;
      pane.out.scrollTop = pane.out.scrollHeight;
      if (w >= words.length) {
        clearInterval(timer);
        if (!ended) {
          ended = true;
          pgSetState(pane, "done");
          pgFinishOne();
        }
      }
    }, 28);
    pgSampleTimers.push(timer);
  });
}

/* ---------- key, language and wiring ---------- */

function pgKeyStatus() {
  keyStatus.textContent = pgStoredKey() ? pgT("keySaved") : pgT("keyNone");
}

function pgApplyLang() {
  document.querySelectorAll("[data-pg]").forEach(function (el) {
    el.textContent = pgT(el.dataset.pg);
  });
  document.querySelectorAll("[data-pg-placeholder]").forEach(function (el) {
    el.setAttribute("placeholder", pgT(el.dataset.pgPlaceholder));
  });
  keyInput.placeholder = pgT("keyPlaceholder");
  pgKeyStatus();
  pgBuildPanes();
}

document.addEventListener("DOMContentLoaded", function () {
  panesEl = document.getElementById("pg-panes");
  if (!panesEl) return;
  datalistEl = document.getElementById("pg-models");
  keyInput = document.getElementById("pg-key");
  keyStatus = document.getElementById("pg-key-status");
  promptEl = document.getElementById("pg-prompt");
  runBtn = document.getElementById("pg-run");
  stopBtn = document.getElementById("pg-stop");
  sampleBtn = document.getElementById("pg-sample");
  addBtn = document.getElementById("pg-add");
  msgEl = document.getElementById("pg-msg");

  keyInput.value = pgStoredKey();
  promptEl.placeholder = pgT("promptPlaceholder");
  pgApplyLang();

  document.getElementById("pg-save-key").addEventListener("click", function () {
    const v = keyInput.value.trim();
    try {
      if (v) localStorage.setItem(PG_KEY_STORAGE, v);
      else localStorage.removeItem(PG_KEY_STORAGE);
    } catch (e) {}
    keyInput.value = v;
    keyStatus.textContent = v ? pgT("keySaved") : pgT("keyNone");
  });

  document.getElementById("pg-clear-key").addEventListener("click", function () {
    try {
      localStorage.removeItem(PG_KEY_STORAGE);
    } catch (e) {}
    keyInput.value = "";
    keyStatus.textContent = pgT("keyRemoved");
  });

  runBtn.addEventListener("click", function () {
    if (!pgRunning) pgRunReal();
  });
  sampleBtn.addEventListener("click", function () {
    if (!pgRunning) pgRunSample();
  });
  stopBtn.addEventListener("click", pgStopAll);

  addBtn.addEventListener("click", function () {
    if (pgRunning || pgPanels.length >= 3) return;
    const used = pgPanels.map(function (p) { return p.input.value.trim(); });
    let next = pgPickModel(2, pgAvailable);
    if (used.indexOf(next) !== -1 && pgAvailable.length) {
      next = pgAvailable.find(function (id) { return used.indexOf(id) === -1 && !/:free$/.test(id); }) || next;
    }
    pgModels.push(next);
    pgBuildPanes();
  });

  promptEl.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && !pgRunning) {
      e.preventDefault();
      pgRunReal();
    }
  });

  const sel = document.getElementById("lang-select");
  if (sel) {
    sel.addEventListener("change", function () {
      pgStopAll();
      pgSetMsg("");
      pgApplyLang();
      promptEl.placeholder = pgT("promptPlaceholder");
      promptEl.value = "";
    });
  }

  pgLoadModels();
});
