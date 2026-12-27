# AI Model Explorer

A simple website for discovering AI models. It lists popular models for chat, images, video, code, and audio. Visitors can search by name or task, filter by category, and open each model's official site.

## Features

- 28 AI models in 5 categories: chat & reasoning, images, video, code, audio & music
- Search by name, maker, task, or tag
- Category filters with model counts
- Each card shows the maker logo, a short description, tags, and whether the model has open weights
- A star rating on every card, from public review sites and app stores (G2, Google Play, App Store, Product Hunt), with the count of reviews
- Domain scores on each card instead of one overall score: coding, math & science, legal, finance, and healthcare. Each score comes from a public test, links to its source, and names the model version that was tested. Missing scores show "No score" rather than a guess
- A short "How to choose a model" guide
- A monthly cost estimator: slide your input and output token use to compare API list prices
- A side-by-side playground: type one prompt and watch two or three models stream answers at the same time, using the visitor's own OpenRouter API key (plus a clearly labelled sample mode with fixed text)
- Six languages: English, Spanish, French, German, Portuguese, and Chinese (Simplified). The choice is saved in the browser
- Light and dark themes, with a switch in the header
- Works on phones and computers
- A site logo in the header and as the browser tab icon

## Files

| Path | What it is |
| --- | --- |
| `public/index.html` | The page content |
| `public/logo.svg` | The site logo: header mark and browser tab icon |
| `public/favicon-32.png` | PNG copy of the logo, for browsers that do not show SVG icons |
| `public/styles.css` | The visual design and both themes |
| `public/app.js` | The model list, search, and filters |
| `public/cost.js` | API list prices and the cost estimator |
| `public/cost.css` | Styles for the cost estimator section |
| `public/scores.js` | Domain score data, sources, and the score panel on cards |
| `public/scores.css` | Styles for the domain score panel |
| `public/lang.js` | Language engine and English text |
| `public/lang-es.js`, `lang-fr.js`, `lang-de.js`, `lang-pt.js`, `lang-zh.js` | Translations |
| `public/lang.css` | Styles for the language picker |
| `public/playground.js` | Side-by-side prompt playground with streaming |
| `public/playground.css` | Styles for the playground |
| `public/pg-lang.js` | Playground text in six languages |
| `public/icons-1.js`, `icons-2.js`, `icons-3.js` | Brand logo shapes for the models |
| `public/theme.js` | Light / dark theme logic |
| `src/worker.js` | A small Cloudflare Worker that serves the `public` folder |
| `freebuff-site.json` | Settings for publishing the site on Cloudflare |

## Run it locally

Open `public/index.html` in a web browser. That is enough to try the site.

Or run a small local server:

```sh
python3 -m http.server 3000 --directory public
```

Then open <http://localhost:3000>.

## Edit the model list

All models are in the `MODELS` list at the top of `public/app.js`. Each entry looks like this:

```js
{
  name: "ChatGPT", maker: "OpenAI", cat: "chat", open: "closed",
  color: "#0f9d76", icon: "openai", url: "https://chatgpt.com",
  desc: "A general assistant for writing, analysis, and problem solving.",
  tags: ["writing", "assistant", "reasoning"],
  rating: { score: 4.6, count: "6,602", source: "G2" },
}
```

- `cat` can be `chat`, `image`, `video`, `code`, or `audio`.
- `open` can be `open`, `partial`, or `closed`.
- `icon` is a key in `ICONS` (defined in the `public/icons-*.js` files).
- `rating` is the star rating on the card: score out of 5, review count, and the review site.

To add a language, copy `public/lang-es.js`, rename it, translate the strings, and add a script tag for it in `public/index.html`. The description and tags for each model go in that file too.

## Domain scores

Domain scores are in the `DOMAIN_SCORES` list near the top of `public/scores.js`. Each entry is `[score %, tested model version, benchmark, source URL]`. The scores come from published tests, checked in December 2026:

- Coding: Terminal-Bench 4.1 (LiveCodeBench for Llama)
- Math & science: GPQA Diamond (a graduate science test; no public AIME math scores were found for these versions)
- Legal: LegalBench or the Vals Legal Index (Vals AI)
- Finance: Vals Finance Index (Vals AI)
- Healthcare: MedQA (Vals AI). That test closed in April 2026, so its scores are for older model versions.

Image, video, and audio tools are not scored, because these tests cover text models only. For tools that use several models (GitHub Copilot, Cursor, OpenHands), other domains depend on the model the user picks in the tool. Do not add a score without a real published source.

## Playground key

The playground calls OpenRouter directly from the browser with the visitor's own API key. The key is saved only in that browser's local storage and is sent only to `openrouter.ai`. No key is stored in this repository or on the site. Do not put a shared key in the code: anyone could read it.

## Publish on Cloudflare

This project is made for Cloudflare Sites. Connect this repository in Cloudflare, or deploy the `public` folder as a static site.

## Note

AI models change fast. Names, prices, and features can move. Scores come from published tests and can change with new model versions. Check the official site before you decide.

Model names and logos are trademarks of their owners. Brand icon files come from [LobeHub Icons](https://github.com/lobehub/lobe-icons) (MIT License).
