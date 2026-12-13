# Study Daily

A personal daily study quiz for two classes: **Japanese** and **Data Visualization**. Pick a class first, then study it.

- **Today**: a short daily set. Japanese: one grammar, kanji, vocabulary and katakana question. Data Viz: one midterm-review, one D3/Vega-Lite, two after-the-midterm and one before-the-midterm question. Same all day on a given device.
- **Review**: missed questions come back 1, 3, 7 and 16 days later.
- **Practice**: unlimited questions for any class. Pick a lesson (or reading), then the entire lesson or a single topic. Japanese lessons split into grammar, kanji and vocabulary, plus a Katakana section.
- **Run**: the Finals Run, five stages that get harder, three hearts, one 50/50 and one Skip. Data Viz also has a 30-question practice exam shaped like the final, with a score by lecture at the end.
- **Progress**: streak, accuracy, badges, and a stamp for every lesson (bronze/silver/gold as you master its questions).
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

Coded with [Claude](https://claude.ai) (Opus 5.5) by Anthropic. Questions were written by Claude from my own lecture notes and readings, plus the Genki I/II and Quartet I textbooks for Japanese.
