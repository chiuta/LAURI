# Pozicia le verifikaciake

Versia 1.2.0, 11 decembri 2026.

## So sas verifikuime

| So | Sar | Rezultato |
|---|---|---|
| Sa e 70 instrumenturya tsinon pe | `npm test`, ando jsdom | bi došenge |
| E butonurya le thulenge tela o instrumenturya | `npm test` | bi `NaN` vaj došenge |
| Kalendaro: 15 maj 1848 (neve stilo) = 3 maj (phuro stilo) | `npm test` | šukar |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | keldi paše e pagina „Romanian Braille” thaj e tabela liblouis `ro.ctb` | šukar, pala korektura |
| Kriteria le konvergencake | keldi paše e pagina le Europeane Centrale Bankake | šukar; e eksceptsi le tratatosqe nane modelime |
| Termeni: zile bi buti thaj o lungipen dži ki pervi zi le butyako | keldi paše art. 269 alin. (2) thaj (4) andar o Kodo le penalone procedurako | šukar; na lagal pe e preventive mezuri |
| Navigacia ando 27 ćhiba | `npm test` | sa e čhavi si les e prevodo; o yiddish dikhel pes katar o dešno ando čhavo |
| O khelipen šaj te agorisarel pes | automato pilot, 77 švetlini | agordo ande cirka 3,5 minuta khelipnaskere |
| E pervi pagina le aplikaciakiri, ek instrumento le linijaha le butonengiri, o startosko ekrano le khelipnaskoro | dikhle randerime | bi dikhline došenge pala ek korektura |

## So na sas verifikuime

- E aver 67 instrumenturya nane keldi paše ek sursa. E faktori le tel-ćhidipnaske vaš o čelik sas rodle thaj na sas arakhle ande ek putardi sursa.
- Khanyik instrumento na sas verifikuime katar o autoro le butyakoro so inspirisardas les.
- E butya premiime na sas genge.
- O zuralo (e gami, o koro, o grafiko le zuralosko, o khelipen pala zuralo) na sas šunde.
- But ekrani na sas dikhle randerime; ništo na sas probime pe ek čačuno telefono.
- E prevodi ande 26 ćhiba avrijal e romanikani si kerde le IA-sa thaj na sas dikhle katar e džena save vorbin len sar dajakiri ćhib. O patyavipen si o maj tel vaš e romani (ortografia č/š/ž, na i sikavni andar i Romania), tatarikani krimeaki (ortografia standardo, na i dobrudžanikani), yiddish thaj rusinikani (formi paše e Prešovosqe); vaš e albanikani, armenikani, makedonikani thaj serbikani, e specialistika termeni mangen verifikacia. „Monte Carlo” ašilas le latinikane literenca thaj ande e ćhiba le kirilikane alfabetoha.
- E markeri pe o os le vaxtosko si aproximativa thaj thode andar generale džanipena.

## Sar šaj te zumavel

Te san autoro ek butyakoro premiime vaj specialisto ande ek fajta, putar ek problema ando depozito le nav le instrumentosko, so si došalo thaj e čači sursa. E instrumenturya korektime avri sar kadya lel o semnalo „verifikuime katar o autoro”, le nav thaj le data.
