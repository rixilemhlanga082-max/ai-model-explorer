# AI Model Explorer

A simple website for discovering AI models. It lists popular models for chat, images, video, code, and audio. Visitors can search by name or task, filter by category, and open each model's official site.

## Features

- 28 AI models in 5 categories: chat & reasoning, images, video, code, audio & music
- Search by name, maker, task, or tag
- Category filters with model counts
- Each card shows the maker logo, a star rating with its review source, a short description, tags, and whether the model has open weights
- A short "How to choose a model" guide
- A monthly cost estimator: slide your input and output token use to compare API list prices
- A side-by-side playground: type one prompt and watch two or three models stream answers at the same time, using the visitor's own OpenRouter API key (plus a clearly labelled sample mode with fixed text)
- Six languages: English, Spanish, French, German, Portuguese, and Chinese (Simplified). The choice is saved in the browser
- Light and dark themes, with a switch in the header
- Works on phones and computers

## Files

| Path | What it is |
| --- | --- |
| `public/index.html` | The page content |
| `public/styles.css` | The visual design and both themes |
| `public/app.js` | The model list, search, and filters |
| `public/cost.js` | API list prices and the cost estimator |
| `public/cost.css` | Styles for the cost estimator section |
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
- `rating` holds the score out of 5, the review count as shown on the source site, and the source name.

To add a language, copy `public/lang-es.js`, rename it, translate the strings, and add a script tag for it in `public/index.html`. The description and tags for each model go in that file too.

## Playground key

The playground calls OpenRouter directly from the browser with the visitor's own API key. The key is saved only in that browser's local storage and is sent only to `openrouter.ai`. No key is stored in this repository or on the site. Do not put a shared key in the code: anyone could read it.

## Publish on Cloudflare

This project is made for Cloudflare Sites. Connect this repository in Cloudflare, or deploy the `public` folder as a static site.

## Note

AI models change fast. Names, prices, and features can move. Ratings come from G2, Google Play, the App Store, and Product Hunt. Check the official site before you decide.

Model names and logos are trademarks of their owners. Brand icon files come from [LobeHub Icons](https://github.com/lobehub/lobe-icons) (MIT License).
