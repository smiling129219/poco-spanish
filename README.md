<p align="center"><img src="docs/banner.svg" alt="Poco — A little Spanish, every day" width="100%"></p>

<p align="center"><strong>Everyday Spanish, one small conversation at a time.</strong></p>
<p align="center">420 words · 8 branching dialogues · English-first explanations · Your progress stays in your browser</p>
<p align="center"><a href="#quick-start">Quick start</a> · <a href="#the-experience">Features</a> · <a href="#bring-your-own-wordbook">Import vocabulary</a> · <a href="README.zh-CN.md">简体中文</a></p>

Poco is a small Spanish practice app for people who want to use what they learn. Type a café order, work through a short story, and return to the words that need another try. Built with plain HTML, CSS and JavaScript, it runs without installing application dependencies.

## The experience

| Practice | What you can do |
| --- | --- |
| **Word lab** | Practice 420 everyday words across 18 topics. Type Spanish from an English prompt, recall an English meaning, or mix both directions. |
| **Your wordbooks** | Import vocabulary, preview duplicates and invalid rows, and revisit tricky words. Store up to 5,000 personal entries, subject to browser storage capacity. |
| **Writing room** | Complete eight five-turn conversations with different paths. Order coffee, buy groceries, arrange a meeting or exchange a T-shirt. |
| **Conversation review** | Revisit your own sentences, see suggestions for recognized error patterns, and learn a related expression. |
| **Story club** | Read six short stories with vocabulary help, English translations and comprehension questions. |
| **Speaking & grammar** | Listen to browser voices, record and replay short replies, and explore six grammar lessons with English explanations. |
| **My journey** | Keep a browser-local practice history and export or import a progress backup. |

### A conversation you can actually finish

```text
Lucía   ¿Qué quieres tomar: café, té o agua?
You     Quiero un café con leche, por favor.
Lucía   ¿Lo quieres pequeño o grande?
You     Grande, para llevar.
```

The partner follows a local script and keyword rules. It handles a set of everyday expressions and may ask you to rephrase. Feedback covers selected patterns and cannot assess all valid answers or all grammar errors. No language-model API or paid model subscription is required.

## Quick start

```sh
git clone https://github.com/smiling129219/poco-spanish.git
cd poco-spanish
node server.mjs
```

Open **http://127.0.0.1:4173** in a current browser. Use a maintained Node.js release. The project has been checked with Node.js 24.

You can also open `dist/index.html` directly for the core activities. Microphone recording requires browser support, permission and a secure context such as HTTPS or localhost. Spanish speech voices depend on the device.

## Bring your own wordbook

In Word lab, choose **Import wordbook**, then select a UTF-8 CSV, TSV or TXT file, or paste rows from a spreadsheet. Preview the entries before importing.

```csv
Spanish,English,Example,Translation
la mochila,backpack,Mi mochila es azul.,My backpack is blue.
el reloj,watch
quedar,to meet up,¿Quedamos mañana?,Shall we meet tomorrow?
```

The first two columns are required. The example and its translation are optional. Use one record per line. Download [the example wordbook](examples/wordbook.csv) to start. Scanned books and PDF or EPUB files need conversion to a word list first.

## Data & privacy

Progress, imported vocabulary and typed conversations live in localStorage on the current browser and origin. They do not automatically sync across devices. Use **My journey → Export / Import** to move a backup. Clearing browser data can remove your history.

Microphone recordings are kept in memory and discarded when you leave the activity. The app does not upload them. Fonts are requested from Google Fonts, with system fallbacks when unavailable. Browser speech synthesis is provided by the browser or operating system and may use an online service.

## Development

```sh
node --test tests/studio.test.mjs
```

The checks cover vocabulary integrity, accepted answers, accents, dialogue paths, import parsing and backup validation. They do not replace browser testing.

```text
dist/       Website and learning content
tests/      Logic and content checks
examples/   Importable sample vocabulary
docs/       Project visuals
server.mjs  Optional localhost preview server
```

Edit `vocabulary.js` and `daily.js` to extend the vocabulary, `dialogues.js` for conversation paths, and `studio.js` for practice interactions. Static hosts can serve the contents of `dist/`. No private hosting configuration is needed.

## Contributing

Contributions to language accuracy, accessibility and everyday scenarios are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please include the exercise, expected behavior and steps to reproduce a problem. Avoid including private learning records in public issues.

## Contact

For questions, bug reports, or suggestions regarding this project, please contact the maintainer at [smiling129219@gmail.com](mailto:smiling129219@gmail.com). Please include a concise description and, where applicable, the steps required to reproduce the issue.
