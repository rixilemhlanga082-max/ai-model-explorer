/* AI Model Explorer — monthly API cost estimator
   Prices are public list prices in USD per 1 million tokens, checked December 2026.
   Only text families that sell tokens through an API have input / output prices.
   Other families bill by image, second, minute, credits, or a monthly plan. */

const PRICING = {
  "ChatGPT": { model: "gpt-6.3-astra", input: 8, output: 40, url: "https://developers.openai.com/api/docs/pricing" },
  "Claude": { model: "claude-sonnet-5-6", input: 2, output: 10, url: "https://platform.claude.com/docs/en/about-claude/pricing" },
  "Gemini": { model: "gemini-3.1-pro-preview", input: 2, output: 12, url: "https://ai.google.dev/gemini-api/docs/pricing", note: "gemini" },
  "Grok": { model: "grok-4.7", input: 2, output: 6, url: "https://docs.x.ai/developers/pricing" },
  "DeepSeek": { model: "deepseek-flash", input: 0.3, output: 1.2, url: "https://api-docs.deepseek.com/quick_start/pricing", note: "deepseek" },
  "Llama": { model: "llama-3.3-70b on Groq", input: 0.59, output: 0.79, url: "https://console.groq.com/docs/models", note: "llama" },
  "Mistral": { model: "Mistral Large 4", input: 0.7, output: 2.1, url: "https://docs.mistral.ai/inference/pricing" },
  "Qwen": { model: "qwen4-max", input: 1.5, output: 4.5, url: "https://www.alibabacloud.com/help/en/model-studio/model-pricing" },
  "Codex": { model: "gpt-5.3-codex", input: 1.75, output: 14, url: "https://developers.openai.com/api/docs/pricing" },

  "Midjourney": { other: "Monthly plan, from $10 a month" },
  "GPT Image": { other: "Charged per image, not per token" },
  "Stable Diffusion": { other: "Per image, from about $0.065" },
  "FLUX": { other: "Per image, from about $0.015" },
  "Ideogram": { other: "Per image, from about $0.008" },
  "Adobe Firefly": { other: "Monthly credits, from $9.99 a month" },
  "Sora": { other: "Plan or credits, not per token" },
  "Veo": { other: "Per video clip, from about $0.40" },
  "Runway": { other: "Per second of video, from about $0.12" },
  "Kling": { other: "Per second of video, about $0.16 through Runway" },
  "Dream Machine": { other: "Credits per video, not per token" },
  "GitHub Copilot": { other: "Monthly plan with usage credits" },
  "Claude Code": { other: "Claude plan, or Claude API token prices" },
  "Cursor": { other: "Monthly plan; some models at API prices" },
  "OpenHands": { other: "Free to self-host; you pay the model's API" },
  "ElevenLabs": { other: "Per character, about $0.08 per 1,000" },
  "Suno": { other: "Monthly plan or credits" },
  "Whisper": { other: "Per minute of audio, about $0.006" },
  "Udio": { other: "Monthly plan or credits" },
};

/* Slider steps: millions of tokens per month. */
const COST_STEPS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];

const inRange = document.getElementById("in-range");
const outRange = document.getElementById("out-range");
const inVal = document.getElementById("in-val");
const outVal = document.getElementById("out-val");
const costList = document.getElementById("cost-list");
const otherList = document.getElementById("other-list");

function fmtTokens(m) {
  return m >= 1000 ? m / 1000 + "B" : m + "M";
}

function fmtMoney(v) {
  if (v === 0) return "$0";
  if (v < 0.01) return "under $0.01";
  if (v >= 1000) return "$" + Math.round(v).toLocaleString("en-US");
  return "$" + v.toFixed(2);
}

function renderCosts() {
  const inM = COST_STEPS[Number(inRange.value)];
  const outM = COST_STEPS[Number(outRange.value)];

  inVal.textContent = tr("tokensFmt", { v: fmtTokens(inM) });
  outVal.textContent = tr("tokensFmt", { v: fmtTokens(outM) });
  inRange.setAttribute("aria-valuetext", tr("ariaTokens", { v: inM >= 1000 ? "1,000" : inM }));
  outRange.setAttribute("aria-valuetext", tr("ariaTokens", { v: outM >= 1000 ? "1,000" : outM }));

  const priced = MODELS.filter((m) => PRICING[m.name] && PRICING[m.name].input != null)
    .map((m) => ({ name: m.name, p: PRICING[m.name], total: inM * PRICING[m.name].input + outM * PRICING[m.name].output }))
    .sort((a, b) => a.total - b.total);

  costList.innerHTML = priced
    .map(({ name, p, total }) => {
      const note = p.note ? " · " + trNote(p.note) : "";
      return `
  <div class="cost-row">
    <div class="cost-model"><strong>${name}</strong><span>${p.model}</span></div>
    <div class="cost-total">${fmtMoney(total)}<span>${tr("perMonth")}</span></div>
    <p class="cost-rate">${tr("priceIn", { v: fmtMoney(p.input) })} · ${tr("priceOut", { v: fmtMoney(p.output) })} ${tr("perMillion")}${note} · <a href="${p.url}" target="_blank" rel="noopener noreferrer">${tr("pricing")}</a></p>
  </div>`;
    })
    .join("");

  const others = MODELS.filter((m) => PRICING[m.name] && PRICING[m.name].other);
  otherList.innerHTML = others
    .map((m) => `
  <div class="other-row"><strong>${m.name}</strong><span>${trOther(m.name, PRICING[m.name].other)}</span></div>`)
    .join("");
}

inRange.addEventListener("input", renderCosts);
outRange.addEventListener("input", renderCosts);

renderCosts();
