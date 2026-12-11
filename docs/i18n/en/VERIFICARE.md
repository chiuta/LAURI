# Verification status

Version 1.2.0, 11 December 2026.

## What was verified

| Item | How | Result |
|---|---|---|
| All 70 tools start | `npm test`, in jsdom | no errors |
| The common buttons under the tools | `npm test` | no `NaN` or errors |
| Calendar: 15 May 1848 (new style) = 3 May (old style) | `npm test` | correct |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | compared with the "Romanian Braille" page and the liblouis table `ro.ctb` | correct, after correction |
| Convergence criteria | compared with the European Central Bank page | correct; treaty exceptions are not modelled |
| Deadlines: days off and extension to the first working day | compared with art. 269 para. (2) and (4) of the Code of Criminal Procedure | correct; does not apply to preventive measures |
| Navigation in 27 languages | `npm test` | all keys have a translation; Yiddish is displayed right to left |
| The game can be finished | autopilot, 77 lights | finished in about 3.5 minutes of play |
| The app's first page, a tool with its button bar, the game's start screen | seen rendered | no visible defects after one proofreading pass |

## What was not verified

- The other 67 tools were not compared with a source. The reduction factors for steel were searched for and not found in an open source.
- No tool was verified by the author of the work that inspired it.
- The prize-winning works were not read.
- The sound (scales, choir, sound chart, game by sound) was not listened to.
- Most screens were not seen rendered; nothing was tried on a real phone.
- The translations into the 26 languages other than Romanian are AI-assisted and have not been reviewed by native speakers. Confidence is lowest for Romani (spelling with č/š/ž, not the school orthography of Romania), Crimean Tatar (standard orthography, not a Dobrujan one), Yiddish and Rusyn (forms close to Prešov); for Albanian, Armenian, Macedonian and Serbian the technical terms need checking. "Monte Carlo" was left in Latin letters even in languages with a Cyrillic alphabet.
- The landmarks on the time axis are approximate and set from general knowledge.

## How you can help

If you are the author of a prize-winning work or a specialist in a field, open an issue in the repository with the tool's name, what is wrong and the correct source. Tools corrected this way receive the label "verified by the author", with the name and date.
