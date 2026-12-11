# Stanje provjere

Verzija 1.2.0, 11. prosinca 2026.

## Što je provjereno

| Stvar | Kako | Rezultat |
|---|---|---|
| Svih 70 alata se pokreće | `npm test`, u jsdom | bez pogrešaka |
| Zajednički gumbi ispod alata | `npm test` | bez `NaN` ili pogrešaka |
| Kalendar: 15. svibnja 1848. (novi stil) = 3. svibnja (stari stil) | `npm test` | točno |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | uspoređeno sa stranicom „Romanian Braille” i tablicom liblouis `ro.ctb` | točno, nakon ispravka |
| Kriteriji konvergencije | uspoređeno sa stranicom Europske središnje banke | točno; iznimke iz ugovora nisu modelirane |
| Rokovi: slobodni dani i produljenje na prvi radni dan | uspoređeno s čl. 269. st. (2) i (4) Zakonika o kaznenom postupku | točno; ne primjenjuje se na preventivne mjere |
| Navigacija na 27 jezika | `npm test` | svi ključevi imaju prijevod; jidiš se prikazuje zdesna nalijevo |
| Igra se može završiti | autopilot, 77 svjetala | završeno za oko 3,5 minute igre |
| Prva stranica aplikacije, alat s trakom gumba, početni zaslon igre | viđeno iscrtano | bez vidljivih nedostataka nakon jednog ispravka |

## Što nije provjereno

- Preostalih 67 alata nije uspoređeno s izvorom. Faktori redukcije za čelik traženi su i nisu pronađeni u otvorenom izvoru.
- Nijedan alat nije provjerio autor rada koji ga je potaknuo.
- Nagrađeni radovi nisu pročitani.
- Zvuk (ljestvice, zbor, zvučni graf, igra po zvuku) nije preslušan.
- Većina zaslona nije viđena iscrtana; ništa nije isprobano na stvarnom telefonu.
- Prijevodi na 26 jezika osim rumunjskog nastali su uz pomoć umjetne inteligencije i nisu ih pregledali izvorni govornici. Povjerenje je najniže za romski (pravopis s č/š/ž, a ne školski iz Rumunjske), krimskotatarski (standardni pravopis, ne dobrudžanski), jidiš i rusinski (oblici bliski prešovskima); za albanski, armenski, makedonski i srpski stručni izrazi traže provjeru. „Monte Carlo” je ostao latinicom i u jezicima s ćirilicom.
- Oslonci na vremenskoj osi približni su i postavljeni iz općeg znanja.

## Kako možeš pomoći

Ako si autor nagrađenog rada ili stručnjak u nekom području, otvori problem u repozitoriju s nazivom alata, onim što je pogrešno i ispravnim izvorom. Tako ispravljeni alati dobivaju oznaku „provjerio autor”, s imenom i datumom.
