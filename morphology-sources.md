# Supplemental Passage Mode grammar data

The added files are an extraction of grammar forms relevant to the existing
study deck, not a new copy of the reading text.

- **English Wiktionary contributors**, Ancient Greek tables and form-of entries,
  extracted by [Kaikki / Wiktextract](https://kaikki.org/dictionary/Ancient%20Greek/index.html).
  The source data used was the available October 30, 2026 dump extraction.
  Individual headwords can be attributed by linking to
  https://en.wiktionary.org/wiki/HEADWORD#Ancient_Greek .
  Adapted data: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).
  The modifications normalize vowel quantity marks, combine movable-nu variants,
  group the source's tables by tense/voice/mood or case/number/gender, and select
  forms that occur in the existing deck. Specific source tables may have missing
  slots; the app does not present a guess as an attested form. Kaikki citation:
  Tatu Ylönen, “Wiktextract: Wiktionary as Machine-Readable Structured Data,”
  LREC 2022, pp. 1317–1325.
- **Perseus Morpheus**, [Perseids fork](https://github.com/perseids-tools/morpheus),
  locally compiled from the open source project under MPL 2.0. The supplemental
  outputs contain factual morphological analyses of forms verified by the
  analyzer, including candidates generated from standard endings and candidate
  forms from the [CLTK Perseus analysis list](https://github.com/cltk/greek_lexica_perseus).
  No CLTK definitions or text, Morpheus executable or source are bundled.
  When a paradigm has only some verified forms, the app explicitly marks it as such.
- A small set of elided forms and spelling variants was reviewed manually, with
  normal forms checked using Morpheus or standard Ancient Greek paradigms.
  The original text and translations are not changed. Suspected original spelling
  errors are marked as likely readings, not definitive parses.

Multiple analyses can fit a surface spelling; the additional data is a
morphological dictionary, not a fully disambiguated syntax treebank.
