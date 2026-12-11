# Gjendja e verifikimit

Versioni 1.2.0, 11 dhjetor 2026.

## Çfarë është verifikuar

| Gjë | Si | Rezultati |
|---|---|---|
| Të 70 mjetet nisen | `npm test`, në jsdom | pa gabime |
| Butonat e përbashkët nën mjete | `npm test` | pa `NaN` ose gabime |
| Kalendari: 15 maj 1848 (stili i ri) = 3 maj (stili i vjetër) | `npm test` | saktë |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | krahasuar me faqen „Romanian Braille” dhe me tabelën liblouis `ro.ctb` | saktë, pas korrigjimit |
| Kriteret e konvergjencës | krahasuar me faqen e Bankës Qendrore Evropiane | saktë; përjashtimet e traktatit nuk janë modeluar |
| Afatet: ditët pushim dhe shtyrja në ditën e parë pune | krahasuar me nenin 269 par. (2) dhe (4) të Kodit të Procedurës Penale | saktë; nuk zbatohet për masat parandaluese |
| Navigimi në 27 gjuhë | `npm test` | të gjithë çelësat kanë përkthim; jidishja shfaqet nga e djathta në të majtë |
| Loja mund të përfundohet | autopilot, 77 drita | përfunduar për rreth 3,5 minuta loje |
| Faqja e parë e aplikacionit, një mjet me shiritin e butonave, ekrani i nisjes së lojës | parë të vizatuara | pa të meta të dukshme pas një korrigjimi |

## Çfarë nuk është verifikuar

- 67 mjetet e tjera nuk janë krahasuar me një burim. Faktorët e reduktimit për çelikun u kërkuan dhe nuk u gjetën në një burim të hapur.
- Asnjë mjet nuk është verifikuar nga autori i punimit që e frymëzoi.
- Punimet e vlerësuara me çmim nuk janë lexuar.
- Tingulli (shkallët, kori, grafiku zanor, loja sipas tingullit) nuk është dëgjuar.
- Shumica e ekraneve nuk janë parë të vizatuara; asgjë nuk është provuar në një telefon real.
- Përkthimet në 26 gjuhët përveç rumanishtes janë të asistuara nga IA dhe nuk janë shqyrtuar nga folës amtarë. Besimi është më i ulëti për romanishten (rromani; drejtshkrim me č/š/ž, jo ai shkollor i Rumanisë), tatarishten e Krimesë (drejtshkrimi standard, jo ai i Dobrexhasë), jidishen dhe rusinishten (forma të afërta me ato të Prešovit); për shqipen, armenishten, maqedonishten dhe serbishten termat e specialitetit kërkojnë verifikim. „Monte Carlo” ka mbetur me shkronja latine edhe në gjuhët me alfabet cirilik.
- Pikat e referimit në boshtin e kohës janë të përafërta dhe vendosur nga njohuritë e përgjithshme.

## Si mund të ndihmosh

Nëse je autor i një punimi të vlerësuar me çmim ose specialist në një fushë, hap një çështje në depo me emrin e mjetit, çfarë është gabim dhe burimin e saktë. Mjetet e korrigjuara kështu marrin shënimin „verifikuar nga autori”, me emrin dhe datën.
