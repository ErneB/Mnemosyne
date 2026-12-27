# Passage Mode morphology coverage audit

Tested the actual word popup entry point for each token across every sentence in all 16 chapters / 32 sections. A simulated DOM test clicked all 8,815 word occurrences. This checks coverage, not manual disambiguation of every syntax context. Three apparent spelling variants have explicitly labeled candidate analyses; no source passage text was edited. Impersonal verbs and reflexive/reciprocal pronouns naturally have incomplete-person or incomplete-case paradigms.

| Chapter | Word taps | Tables | Indeclinable | Unresolved |
|---:|---:|---:|---:|---:|
| 1 | 184 | 134 | 50 | 0 |
| 2 | 282 | 197 | 85 | 0 |
| 3 | 439 | 311 | 128 | 0 |
| 4 | 405 | 273 | 132 | 0 |
| 5 | 608 | 406 | 202 | 0 |
| 6 | 686 | 464 | 222 | 0 |
| 7 | 645 | 453 | 192 | 0 |
| 8 | 690 | 478 | 212 | 0 |
| 9 | 752 | 570 | 182 | 0 |
| 10 | 570 | 408 | 162 | 0 |
| 11 | 770 | 572 | 198 | 0 |
| 12 | 614 | 448 | 166 | 0 |
| 13 | 410 | 302 | 108 | 0 |
| 14 | 526 | 397 | 129 | 0 |
| 15 | 621 | 448 | 173 | 0 |
| 16 | 613 | 431 | 182 | 0 |
| Total | 8815 | 6292 | 2523 | 0 |

The supplemental tables use English Wiktionary data via Kaikki/Wiktextract, locally checked Perseus Morpheus analysis, and manually reviewed forms. The existing hand-curated breakdowns remain. A form may have several interpretations; the UI displays alternatives instead of pretending every contextual parse is uniquely determined. See [source and attribution notes](morphology-sources.md).
