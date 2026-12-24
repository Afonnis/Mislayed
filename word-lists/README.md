# Word lists

`hr.txt` is the list of Croatian words built into Mislayed, which helps it tell Croatian typed on
the English layout (or English typed on the Croatian one) from what was meant: one word per line,
lowercase.

It is made from two sources by `tools/build-word-lists.py`:

- the words of the Croatian [Tatoeba](https://tatoeba.org) sentences
  ([CC BY 2.0 FR](https://creativecommons.org/licenses/by/2.0/fr/)), and
- the Croatian word counts of [FrequencyWords](https://github.com/hermitdave/FrequencyWords) by
  Hermit Dave (content/2018/hr/hr_50k.txt, counted from [OpenSubtitles](https://www.opensubtitles.org)
  via [OPUS](https://opus.nlpl.eu/OpenSubtitles2018.php)), licensed under
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): the words seen at least 5 times
  per million words, except English words that the Tatoeba sentences do not have.

Being adapted from CC BY-SA 4.0 material, this list is licensed under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) too. Changes: words were lowercased,
filtered by the Croatian alphabet and frequency, merged with the Tatoeba words and sorted.

The other languages' lists come from Tatoeba sentences only (see [NOTICE.md](../NOTICE.md)).
