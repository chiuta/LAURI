# Tekşerüv alı

Versiya 1.2.0, 11 Kânunievvel 2026.

## Ne tekşerildi

| Şey | Qaysı usul ile | Netice |
|---|---|---|
| 70 asılnıñ ekisi de açıla | `npm test`, jsdom'da | hatasız |
| Asılarnıñ altındaki umumiy dögmeler | `npm test` | `NaN` yaki hata yoq |
| Taqvim: 15 Mayıs 1848 (yañı üslüp) = 3 Mayıs (eski üslüp) | `npm test` | doğru |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | „Romanian Braille” saifesi ve liblouis `ro.ctb` cedveli ile qıyaslandı | tüzetmeden soñra doğru |
| Yaqınlaşuv ölçütleri | Avropa Merkeziy Bankası saifesi ile qıyaslandı | doğru; anlaşmadaki istisnalar modellenmedi |
| Müddetler: bayram künleri ve ilk iş künine uzatuv | Cinayet Muhakeme Kodeksiniñ 269-ncı maddesiniñ (2) ve (4) bentleri ile qıyaslandı | doğru; ögünü alıcı tedbirlerge tatbiq etilmey |
| 27 tilde gezinüv | `npm test` | bütün açarlarnıñ tercümesi bar; yidiş sağdan sola kösterile |
| Oyun bitirile bile | avtomatik pilot, 77 yarıq | taxminen 3,5 daqqalıq oyunda bitti |
| Ilovanıñ ilk saifesi, dögme çubuqlı bir asıl, oyunnıñ başlanğıç ekranı | çizilgen alda körüldi | bir tüzetmeden soñra köze çarpqan eksiklik yoq |

## Ne tekşerilmedi

- Qalğan 67 asıl bir menbağa qıyaslanmadı. Polat içün azaltuv faktorları qıdırıldı ve açıq bir menbada tapılmadı.
- Hiç bir asıl, oña ilham bergen işniñ müellifi tarafından tasdiqlanmadı.
- Mükâfatlanğan işler oqulmadı.
- Ses (dizeler, xor, sesli grafik, sesge köre oyun) tıñlanmadı.
- Ekranlarnıñ çoqusı çizilgen alda körülmedi; hiç bir şey hasiy telefonda sınalmadı.
- Romen tilinden maada 26 tilniñ tercümeleri yapay zekâ yardımı ile yapılğan olıp, ana tilinde laf etkenler tarafından közden keçirilmedi. İtimat eñ aşağı olğan tiller: romanî (č/š/ž ile yazılış, Romaniyadaki mektep yazılışı degil), qırımtatar (standart imlâ, Dobruca imlâsı degil), yidiş ve rusin (Prešov'qa yaqın şekiller); arnavutça, ermenice, makedonca ve sırpçada ihtisas terminleri tekşerüv talap ete. „Monte Carlo” kiril elifbeli tillerde de latin arifleri ile qaldı.
- Zaman oqundaki dayanaq noqtaları yaqın-yaqın olıp umumiy bilgiden qoyuldı.

## Nasıl yardım ete bilesiñ

Eger mükâfatlanğan bir işniñ müellifi yaki bir saada mütehassıs isseñ, depoda asılnıñ adı, neniñ yañlış olğanı ve doğru menba ile bir mesele aç. Bu yol ile tüzetilgen asıllar, at ve tarih ile birlikte „müellif tarafından tasdiqlandı” qaydını ala.
