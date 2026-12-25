# Changelog

What changed for people using Mislayed (called LayFlip until 3.0), newest first. Installers for every
version are on the [releases page](https://github.com/Afonnis/Mislayed/releases); accuracy numbers come from the benchmark
described in [HOW-IT-WORKS.md](HOW-IT-WORKS.md#accuracy).

## 3.3.0 - 2026-12-25

- **Many more languages are fixed on the first scroll.** Typed on the English layout: Bulgarian
  (Phonetic) now comes out right in 99.4% of sentences (was 94.7%), Italian 99.3% (94.8%), Georgian
  (QWERTY) 99.4% (94.3%), Persian 98.7% (93.5%), Armenian 98.6% (92.4%), Arabic 98.3% (95.6%),
  Serbian 97.9% (93.1%), Macedonian 97.8% (92.8%). Typed on the Russian layout: Polish 96.5%
  (90.9%), Latvian 96.4% (87.4%). Letters on punctuation keys (Hebrew "ף" and Persian "ک" on ";",
  Serbian "ћ" on the apostrophe, Italian "ò") are read as letters, words left over in an otherwise
  converted sentence follow it, and what is left of a word whose AltGr letters the Russian layout
  could not type ("mj" for Polish "mój") comes back with it.
- **Russian and Ukrainian keep working with more layouts installed.** With the Belarusian, Kazakh,
  Kyrgyz or Tatar layout next to them, Ukrainian typed on the Russian layout was fixed in only
  94-95% of sentences; now 98.7-99.7%, as without them. Mislayed now knows the most common
  Belarusian words too, and a bigger list of Croatian ones.
- With English-layout punctuation, "gkz;" is now "пляж", not "пля;" (";" is "ж" on the Russian
  and Ukrainian layouts).

The Croatian word list is made partly from FrequencyWords counts (CC BY-SA 4.0) and is published
under that licence in [word-lists/hr.txt](word-lists/README.md).

## 3.2.0 - 2026-12-22

- **German and Turkish typed on the English layout are fixed more often.** Their layouts share
  almost every key with English (German swaps Y and Z), so Mislayed now also knows the most common
  words of English, German, Italian, Croatian and Turkish and lets the words of the phrase decide:
  "Wir leben im Yeitalter" becomes "Zeitalter". German typed on the English layout comes out right
  on the first scroll in 98.4% of sentences (was 97.2%), Turkish in 98.2% (was 96.7%). Correctly
  typed text is changed no more often than before.

## 3.1.0 - 2026-12-20

- **Russian or Ukrainian is now told apart by the words, not just the letters.** The two languages
  share every key but three, so "было" and "біло" are one keystroke apart; Mislayed now also knows
  the 12,000 most common words of each and picks the language of the whole phrase from them.
  Ukrainian typed on the Russian layout comes out right on the first scroll in 99.7% of sentences
  (was 94.9%), Russian typed on the Ukrainian layout in 99.6% (was 97.8%) - "её" typed there as
  "е'" included - and "мама мыла раму" no longer becomes "мама міла раму".

## 3.0.1 - 2026-12-19

- Arabic typed on the English layout is fixed as well as before 3.0.0 again:
  3.0.0 took a few Arabic, Bulgarian, Turkish and other words for Latin abbreviations ("يريد"
  typed on the English layout reads "dvd") and left them unconverted.

## 3.0.0 - 2026-12-19

- **LayFlip is now Mislayed.** Another program, for the Mac, was already called LayFlip. Installing
  Mislayed over LayFlip moves your settings and learned exceptions across, keeps starting with Windows
  and the desktop shortcut if you had them, and removes LayFlip. A new icon to go with the name.
- **Abbreviations stay as typed:** "HTTP" no longer becomes "РЕЕЗ", nor "brb" "ики" - over seventy
  common Latin abbreviations and chat words (HTTP, USB, PDF, SQL, lol, brb, btw...) are left alone.

## 2.9.2 - 2026-11-18

- **Report a problem** in the tray menu: when LayFlip fixes something wrong, send the example in a few
  clicks. The window is filled in from the last gesture; you check and edit it, and it opens a form in
  your browser - nothing is sent unless you press Submit there yourself.
- **Kazakh, Kyrgyz and Mongolian letter models retrained** on Tatoeba and Common Voice sentences
  (public domain) instead of Wikipedia text. Mongolian typed on the Russian layout is fixed more
  often (90.2 -> 96.5% of sentences), Kyrgyz typed on English 48.9 -> 52.2%, Kazakh about the same.
- The license text now names the contact address for commercial licenses.

## 2.9.1 - 2026-10-20

- **New license:** free for personal use, a commercial license for work. Versions up to 2.9.0 stay
  under the MIT License. The installer now shows the agreement, and there are privacy notes
  (PRIVACY.md) and a list of third-party data (NOTICE.md).

## 2.9.0 - 2026-10-14

- **Fixing without a selection.** Typed a phrase on the wrong layout? Just do the gesture: LayFlip selects
  what you typed since the last click or arrow key and fixes it. With nothing typed, it takes the line
  from its start up to the caret. The caret stays where it was, text after it is not touched, and the
  undo gesture works the same. Checked in plain and rich text boxes and in the Windows 11 Notepad.
- **Times, units and quotes in a fixed phrase:** "15^30" comes back as "15:30" (the Shift+6 key), "70 ru" as
  "70 кг", "1500 he,/" as "1500 руб." and "1500 uhy/" as "1500 грн.", and an opening quote typed as @
  becomes " like the closing one already did.
- **Caps Lock left on:** "пРИВЕТ" and "gHBDTN" (a capital typed with Shift while Caps Lock was on) come back
  as "Привет". Names like "iPhone", "GitHub", "mRNA" are left alone.
- The Windows 11 Notepad sometimes ignored the paste after a fix; LayFlip now checks that the text
  arrived and pastes again if it did not.
- A README for people who just want to use the app, with a recorded demo; the details moved to
  HOW-IT-WORKS.md and DEVELOPMENT.md.
- The landing page in English as well.

## 2.8.2 - 2026-10-13

- **Kazakh, Kyrgyz and Mongolian (Cyrillic)** - 38 languages in all. Kazakh 99.4% of sentences fixed
  when typed on the English layout and 99.9% on the Russian one, Kyrgyz 98.6% on the Russian one,
  Mongolian 97.9% on the English one.
- **Armenian and Georgian punctuation** typed on the English layout comes back: the Armenian Eastern
  layout has ":" on the 1 key and "," on the 5 key, so a fixed sentence used to end in "1".
- **Fixed:** with a Czech, French, Hungarian or another layout that has a letter on Shift+/ installed,
  a question typed with English punctuation ended in "," instead of "?".
- English typed on the Russian layout is read from the one layout the whole phrase reads best from -
  with Bulgarian (Phonetic) installed 95.6% -> 99.2%, with Mongolian 94.0% -> 99.1%.
- The second scroll keeps offering the Ukrainian (or Russian) reading with a Kazakh or Kyrgyz layout
  installed.

## 2.8.0 - 2026-10-13

- **Settings window**: Settings... in the tray menu, or a double-click on the tray icon - interface
  language, start with Windows, gesture key, undo and how long it stays possible, layout switching,
  programs where the gesture is off, the detailed log. The tray menu is shorter.
- Latvian typed on the Ukrainian layout: "ū" (AltGr+U, "ґ" on the Ukrainian layout) comes back as "ū",
  not "\" - 75.7% -> 89.7%.

## 2.7.0 - 2026-10-12

- 13 more languages: Dutch, Swedish, Danish, Norwegian, Finnish, Hungarian, Romanian, Slovak,
  Lithuanian, Latvian, Icelandic, Croatian and Estonian (35 in all).

## 2.6.1 - 2026-10-10

- The installer's artwork says LayFlip.

## 2.6.0 - 2026-10-10

- **Renamed from Layout Fixer Desktop to LayFlip.** Installing over the old program moves your
  settings and learned exceptions across and removes it.
- Spanish, Italian, Portuguese, Turkish, Czech, Tatar, Arabic and Persian (22 languages).

## 2.5.0 - 2026-10-10

- Greek, German, French, Polish, Bulgarian, Serbian (Cyrillic), Macedonian, Hebrew, Armenian and
  Georgian (14 languages).
- Dead keys and AltGr: Greek accents, French AZERTY apostrophes, Polish letters typed with AltGr.

## 2.4.1 - 2026-10-09

- The gesture works in Codex and the new Windows 11 Notepad.
- The letter model knows common first names, patronymics and surnames (Russian, Ukrainian,
  Belarusian), so names convert on the first scroll.
- Quotes typed the English way stay quotes.

## 2.4.0 - 2026-10-09

- Belarusian.
- Ukrainian "ґ" converts; conversion is 2-3 times faster.
- A Ukrainian name typed on the Russian layout ("Андрый") becomes "Андрій" on the second scroll.

## 2.3.0 - 2026-10-07

- A window listing the learned exceptions (words you undid a fix of), to remove any of them.

## 2.2.1 - 2026-10-07

- Ukrainian typed on the Russian layout, and Russian typed on the Ukrainian one, are fixed.

## 2.2.0 - 2026-10-07

- A new letter model learned from real sentences; the phrase is decided as a whole, not word by word.
- The second scroll switches a phrase between Russian and Ukrainian.
- Punctuation keys that are letters on the other layout (б ю ж э х ъ) are read from context.

## 2.1.1 - 2026-10-07

- The installer's finish-page checkboxes are visible and work.

## 2.1.0 - 2026-10-07

- First release: hold the key under Esc and scroll up to fix the selection, down to undo; Russian,
  Ukrainian and English; interface in Russian, Ukrainian and English; per-app exclusion; installer.
