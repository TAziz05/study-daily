# Study Daily

A personal study tool with three tracks: **Data Visualization (final)**, **Japanese (final)** — Quartet L1–3, keigo, and the Quartet I workbook answer key (L1–3, ○× and fill-in-the-blank) — and **Japanese (general review)** — Genki I & II, Quartet, katakana.

- **Today**: a short daily set per track, the same all day on a given device.
- **Review**: missed questions come back 1, 3, 7 and 16 days later.
- **Practice**: unlimited questions by lesson or topic — 4-choice, **6-choice (hard)**, **type the answer**, **flashcards**, and **Drills**: sort items into groups, put things in order, match pairs, fill in code, and endless generated calculations (D3 scales, data joins, bins, filters, graphs) with worked solutions.
- **Learn**: a beginner **D3 & Vega-Lite tutorial** with live, editable code and visual scale/data-join helpers, study notes per lecture/lesson, a printable Viz **cheat sheet**, Japanese **reading passages and listening scripts** (T/F, multiple choice, Q&A), **作文 practice** with live checks and a model answer, and browsable **vocab/kanji lists** with meanings hidden.
- **Mock finals** (Run tab): timed, full-length, randomized every time. Also 10- and 30-minute mini versions. Viz: 20 numbered questions (~80 parts, ~100 pts, 1/3 pre-midterm incl. D3, 2/3 post). Japanese (85 pts): 聴解 read aloud by the browser (twice), 文法・敬語, 読解, ミニ作文. Write-in answers are self-graded against model answers. Extra passages live in `mock.js`.
- **Run**: the Finals Run (five stages, three hearts, 50/50 and Skip) and a 30-question **practice exam** shaped like each final.
- **Progress**: streak, accuracy, badges and bronze/silver/gold lesson stamps.
- **Sync devices**: progress lives in each browser. Copy the sync code to move it to another device.

## Adding questions

Questions live in `data/src/*.json`. The file prefix sets the class: `dv_` (Data Viz) or `jp_` (Japanese). Each question looks like:

```json
{"t": "Topic", "s": "Source (lecture/reading + section)", "q": "Question", "a": "Correct answer", "w": ["Wrong 1", "Wrong 2", "Wrong 3"], "e": "Explanation"}
```

Japanese kanji questions are generated from `build/kanji_data.txt`, vocabulary from `build/vocab_genki1.txt`, `build/vocab_genki2.txt` and `build/vocab_quartet1.txt` (`lesson|word|reading|meaning`), and katakana practice from `build/katakana.py`. After editing, rebuild `questions.js` with:

```
python3 build/build.py
```

## Credits

Coded with [Claude](https://claude.ai) (Opus 5.5) by Anthropic. Questions were written by Claude from my own lecture notes and readings, plus the Genki I/II and Quartet I textbooks and the Quartet I workbook answer key for Japanese.
