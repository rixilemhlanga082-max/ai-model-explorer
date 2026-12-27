/* AI Model Explorer — domain scores and their rendering. Loaded before app.js. */

/* Domain scores: published test results, checked December 2026.
   Each cell: [score %, tested model version, benchmark, source URL].
   No score is filled in by hand: every value comes from the source link.
   "tool: true" marks products whose score depends on the model chosen inside. */
const DOMAIN_IDS = ["code", "math", "legal", "finance", "health"];
const DOMAIN_SCORES = {
  ChatGPT: {
    code: [67.3, "GPT-6.3 Astra", "Terminal-Bench 4.1", "https://openai.com/index/introducing-gpt-6-3-astra"],
    math: [96.6, "GPT-6.3 Astra", "GPQA Diamond", "https://deploymentsafety.openai.com/gpt-6-3-astra/evaluations-used-to-assess-high-biological-capabilities"],
    legal: [89.12, "GPT-6.3 Astra", "LegalBench (Vals AI)", "https://www.vals.ai/benchmarks/legal_bench"],
    finance: [62.32, "GPT-6.3 Astra", "Vals Finance Index", "https://www.vals.ai/benchmarks/finance_index"],
    health: [96.09, "GPT-5.4", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  Claude: {
    code: [73.0, "Claude Opus 5.6", "Terminal-Bench 4.1", "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"],
    math: [96.0, "Claude Fable 5.2", "GPQA Diamond", "https://epoch.ai/benchmarks/gpqa-diamond"],
    legal: [88.56, "Claude Fable 5", "LegalBench (Vals AI)", "https://www.vals.ai/benchmarks/legal_bench"],
    finance: [64.12, "Claude Opus 5.6", "Vals Finance Index", "https://www.vals.ai/benchmarks/finance_index"],
    health: [95.41, "Claude Opus 4.6", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  Gemini: {
    code: [60.0, "Gemini Helium", "Terminal-Bench 4.1", "https://deepmind.google/models/gemini"],
    math: [93.6, "Gemini Helium", "GPQA Diamond", "https://epoch.ai/benchmarks/gpqa-diamond"],
    legal: [88.3, "Gemini 4 Argon", "LegalBench (Vals AI)", "https://www.vals.ai/benchmarks/legal_bench"],
    finance: [68.31, "Gemini 4 Neon", "Vals Finance Index", "https://www.vals.ai/benchmarks/finance_index"],
    health: [96.37, "Gemini 3.1 Pro Preview", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  Grok: {
    code: [38.8, "Grok 4.7", "Terminal-Bench 4.1", "https://hub.harborframework.com/orgs/terminal-bench/datasets/terminal-bench/latest/leaderboard"],
    math: [92.7, "Grok 4.7", "GPQA Diamond", "https://epoch.ai/benchmarks/gpqa-diamond"],
    legal: [84.39, "Grok 4.7", "LegalBench (Vals AI)", "https://www.vals.ai/benchmarks/legal_bench"],
    finance: [58.83, "Grok 4.7", "Vals Finance Index", "https://www.vals.ai/benchmarks/finance_index"],
    health: [94.55, "Grok 4.20", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  DeepSeek: {
    code: [61.1, "DeepSeek-V4.1-Flash", "Terminal-Bench 4.1", "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"],
    math: [93.2, "V4.1 Flash (Oct update)", "GPQA Diamond", "https://epoch.ai/benchmarks/gpqa-diamond"],
    legal: [83.28, "DeepSeek V4.1 Flash", "LegalBench (Vals AI)", "https://www.vals.ai/benchmarks/legal_bench"],
    finance: [61.19, "DeepSeek V4.1 Flash 1214", "Vals Finance Index", "https://www.vals.ai/benchmarks/finance_index"],
    health: [93.92, "DeepSeek V3.2", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  Llama: {
    code: [43.4, "Llama 4 Maverick", "LiveCodeBench", "https://dev.meta.ai/llama/models/llama-4"],
    math: [54.0, "Llama 4 Maverick", "GPQA Diamond", "https://ai.meta.com/llama"],
    legal: [77.81, "Llama 4 Maverick", "LegalBench (Vals AI)", "https://www.vals.ai/benchmarks/legal_bench"],
    finance: null,
    health: [50.9, "Llama 4 Scout", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  Mistral: {
    code: [27.6, "Mistral Large 4", "Terminal-Bench 4.1", "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B"],
    math: [90.2, "Mistral Large 4", "GPQA Diamond", "https://epoch.ai/models/mistral-large-4"],
    legal: [75.3, "Mistral 5 Nano", "Vals Legal Index", "https://www.vals.ai/benchmarks/legal_index"],
    finance: [59.24, "Mistral 5 Flash", "Vals Finance Index", "https://www.vals.ai/benchmarks/finance_index"],
    health: [82.23, "Mistral Large 3", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  Qwen: {
    code: [45.2, "Qwen4-Max", "Terminal-Bench 4.1", "https://hub.harborframework.com/orgs/terminal-bench/datasets/terminal-bench/latest/leaderboard"],
    math: [94.0, "Qwen4-Max", "GPQA Diamond", "https://epoch.ai/models/qwen4-max"],
    legal: [83.61, "Qwen 3.8 Max", "LegalBench (Vals AI)", "https://www.vals.ai/benchmarks/legal_bench"],
    finance: [61.99, "Qwen 4 Max", "Vals Finance Index", "https://www.vals.ai/benchmarks/finance_index"],
    health: [95.21, "Qwen 3.5 Plus", "MedQA (Vals AI)", "https://www.vals.ai/benchmarks/medqa"],
  },
  Codex: {
    tool: false,
    code: [68.2, "GPT-6.3 Astra (Codex)", "Terminal-Bench 4.1", "https://snorkel.ai/leaderboard/terminal-bench"],
    math: [92.6, "GPT-5.3-Codex", "GPQA Diamond", "https://openai.com/index/introducing-gpt-5-4"],
  },
  "Claude Code": {
    code: [70.3, "Claude Opus 5.6", "Terminal-Bench 4.1", "https://snorkel.ai/leaderboard/terminal-bench"],
  },
  "GitHub Copilot": {
    tool: true,
    code: [71.2, "Copilot Fusion Max", "Terminal-Bench 4.1", "https://blog.github.com/changelog/2026-11-17-github-copilot-fusion-updates-more-availability-benchmarks-and-models"],
  },
  Cursor: { tool: true },
  OpenHands: { tool: true },
};

function domainsHTML(m) {
  const data = DOMAIN_SCORES[m.name] || {};
  const head = `<p class="dom-head">${scT("title")}</p>`;

  if (m.cat !== "chat" && m.cat !== "code") {
    return `<div class="domains">${head}<p class="dom-none">${scT("notText")}</p></div>`;
  }

  const rows = DOMAIN_IDS.filter((id) => !data.tool || data[id]).map((id) => {
    const label = scT(id);
    const cell = data[id];
    if (!cell) {
      return `<div class="dom-row dom-miss"><span class="dom-name">${label}</span><span class="dom-val">${scT("noScore")}</span></div>`;
    }
    const [score, tested, bench, url] = cell;
    const tip = scT("tested", { model: tested, bench });
    const pct = Math.max(0, Math.min(100, score));
    return `<div class="dom-row" title="${tip}">
      <span class="dom-name">${label}</span>
      <span class="dom-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
      <a class="dom-val" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label}: ${score}% · ${tip}">${score}<small>%</small></a>
    </div>`;
  }).join("");

  const extra = data.tool ? `<p class="dom-none">${scT("tool")}</p>` : "";
  return `<div class="domains">${head}${rows}${extra}</div>`;
}

/* Text for the score panel in six languages. Reads the global LANG from lang.js. */
const SCORE_LANG = {
  en: {
    title: "Domain scores",
    code: "Coding", math: "Math & science", legal: "Legal", finance: "Finance", health: "Healthcare",
    noScore: "No score", notText: "Not rated by domain. These tests cover text models only.",
    tool: "Other domains depend on the model chosen in the tool.",
    tested: "Tested: {model} · {bench}",
    note: "These are published test results, not the star ratings shown above the scores. Tests: Terminal-Bench 4.1 (coding tasks), GPQA Diamond (graduate science, used here for math and science), LegalBench and Vals Finance Index (Vals AI), MedQA (medical exam; that test closed in April 2026, so its scores are for older versions). Tests differ by maker and some scores are for an older model version. Point at a score to see which version was tested, or click it to open the source.",
  },
  es: {
    title: "Puntuación por área",
    code: "Programación", math: "Matemáticas y ciencia", legal: "Derecho", finance: "Finanzas", health: "Salud",
    noScore: "Sin puntuación", notText: "Sin puntuación por área. Estas pruebas solo cubren modelos de texto.",
    tool: "Las demás áreas dependen del modelo que elijas en la herramienta.",
    tested: "Probado: {model} · {bench}",
    note: "Son resultados publicados de pruebas, no las estrellas que aparecen encima de las notas. Pruebas: Terminal-Bench 4.1 (tareas de código), GPQA Diamond (ciencia de nivel avanzado, usada aquí para matemáticas y ciencia), LegalBench y Vals Finance Index (Vals AI), MedQA (examen médico; esa prueba se cerró en abril de 2026, así que sus notas son de versiones anteriores). Las pruebas varían según el fabricante y algunas notas son de una versión anterior del modelo. Pasa el cursor sobre una nota para ver qué versión se probó, o pulsa para abrir la fuente.",
  },
  fr: {
    title: "Notes par domaine",
    code: "Code", math: "Maths et sciences", legal: "Droit", finance: "Finance", health: "Santé",
    noScore: "Pas de note", notText: "Pas de note par domaine. Ces tests ne couvrent que les modèles de texte.",
    tool: "Les autres domaines dépendent du modèle choisi dans l'outil.",
    tested: "Testé : {model} · {bench}",
    note: "Ce sont des résultats de tests publiés, pas les étoiles affichées au-dessus des notes. Tests : Terminal-Bench 4.1 (tâches de code), GPQA Diamond (science de niveau avancé, utilisée ici pour les maths et les sciences), LegalBench et Vals Finance Index (Vals AI), MedQA (examen médical ; ce test a fermé en avril 2026, ses notes portent donc sur d'anciennes versions). Les tests varient selon le fabricant et certaines notes portent sur une version antérieure du modèle. Survolez une note pour voir la version testée, ou cliquez pour ouvrir la source.",
  },
  de: {
    title: "Noten nach Bereich",
    code: "Programmieren", math: "Mathe & Wissenschaft", legal: "Recht", finance: "Finanzen", health: "Gesundheit",
    noScore: "Keine Note", notText: "Keine Noten nach Bereich. Diese Tests gelten nur für Textmodelle.",
    tool: "Die anderen Bereiche hängen vom gewählten Modell im Tool ab.",
    tested: "Getestet: {model} · {bench}",
    note: "Das sind veröffentlichte Testergebnisse, nicht die Sterne über den Noten. Tests: Terminal-Bench 4.1 (Programmieraufgaben), GPQA Diamond (Wissenschaft auf hohem Niveau, hier für Mathe und Wissenschaft genutzt), LegalBench und Vals Finance Index (Vals AI), MedQA (Medizinprüfung; dieser Test wurde im April 2026 geschlossen, seine Noten gelten daher für ältere Versionen). Die Tests unterscheiden sich je nach Hersteller, und manche Noten gelten für eine ältere Modellversion. Zeige auf eine Note, um die getestete Version zu sehen, oder klicke, um die Quelle zu öffnen.",
  },
  pt: {
    title: "Notas por área",
    code: "Programação", math: "Matemática e ciência", legal: "Direito", finance: "Finanças", health: "Saúde",
    noScore: "Sem nota", notText: "Sem nota por área. Estes testes cobrem apenas modelos de texto.",
    tool: "As outras áreas dependem do modelo escolhido na ferramenta.",
    tested: "Testado: {model} · {bench}",
    note: "São resultados publicados de testes, não as estrelas mostradas acima das notas. Testes: Terminal-Bench 4.1 (tarefas de código), GPQA Diamond (ciência de nível avançado, usada aqui para matemática e ciência), LegalBench e Vals Finance Index (Vals AI), MedQA (exame médico; esse teste foi encerrado em abril de 2026, por isso suas notas são de versões antigas). Os testes variam por fabricante e algumas notas são de uma versão anterior do modelo. Passe o mouse sobre uma nota para ver qual versão foi testada, ou clique para abrir a fonte.",
  },
  zh: {
    title: "各领域得分",
    code: "编程", math: "数学与科学", legal: "法律", finance: "金融", health: "医疗健康",
    noScore: "暂无得分", notText: "不按领域评分。这些测试只覆盖文本模型。",
    tool: "其他领域取决于你在工具中选择的模型。",
    tested: "测试模型：{model} · {bench}",
    note: "这些是公开的测试结果，不是分数上方的星级评分。测试包括：Terminal-Bench 4.1（编程任务）、GPQA Diamond（研究生水平的科学题，这里用于数学与科学）、LegalBench 和 Vals Finance Index（Vals AI）、MedQA（医学考试；该测试已于 2026 年 4 月停止更新，因此其分数来自较旧的模型版本）。不同厂商的测试方法不同，部分分数来自旧版本模型。将鼠标停在分数上可查看测试的版本，点击可打开来源。",
  },
};

function scT(key, vars) {
  const code = typeof LANG !== "undefined" && SCORE_LANG[LANG] ? LANG : "en";
  const pack = SCORE_LANG[code] || SCORE_LANG.en;
  let s = pack[key] != null ? pack[key] : SCORE_LANG.en[key] != null ? SCORE_LANG.en[key] : key;
  if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  return s;
}

const SCORE_HINT = {
  en: "Point at a score to see the tested model version. Click it to open the source.",
  es: "Pasa el cursor sobre una nota para ver la versión probada. Pulsa para abrir la fuente.",
  fr: "Survolez une note pour voir la version testée. Cliquez pour ouvrir la source.",
  de: "Zeige auf eine Note, um die getestete Version zu sehen. Klicke, um die Quelle zu öffnen.",
  pt: "Passe o mouse sobre uma nota para ver a versão testada. Clique para abrir a fonte.",
  zh: "将鼠标停在分数上可查看测试的模型版本，点击可打开来源。",
};

function scApplyNote() {
  const el = document.getElementById("note-text");
  if (el) el.textContent = scT("note");
  const hint = document.getElementById("dom-note");
  if (hint) hint.textContent = SCORE_HINT[typeof LANG !== "undefined" && SCORE_HINT[LANG] ? LANG : "en"];
}

document.addEventListener("DOMContentLoaded", function () {
  scApplyNote();
  const sel = document.getElementById("lang-select");
  if (sel) sel.addEventListener("change", scApplyNote);
});
