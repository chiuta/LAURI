# Doğrulama Durumu

Sürüm 1.2.0, 11 Aralık 2026.

## Neler doğrulandı

| Konu | Nasıl | Sonuç |
|---|---|---|
| 70 aracın hepsi açılıyor | `npm test`, jsdom'da | hatasız |
| Araçların altındaki ortak düğmeler | `npm test` | `NaN` ya da hata yok |
| Takvim: 15 Mayıs 1848 (yeni stil) = 3 Mayıs (eski stil) | `npm test` | doğru |
| Braille: ă = 16, â = 126, î = 146, ș = 156, ț = 246 | „Romanian Braille” sayfası ve liblouis `ro.ctb` tablosuyla karşılaştırıldı | düzeltmeden sonra doğru |
| Yakınsama ölçütleri | Avrupa Merkez Bankası sayfasıyla karşılaştırıldı | doğru; antlaşmadaki istisnalar modellenmedi |
| Süreler: tatil günleri ve ilk iş gününe uzatma | Ceza Muhakemesi Kanunu m. 269 f. (2) ve (4) ile karşılaştırıldı | doğru; koruma tedbirleri için geçerli değil |
| 27 dilde gezinme | `npm test` | tüm anahtarların çevirisi var; Yidiş sağdan sola görüntüleniyor |
| Oyun bitirilebiliyor | otomatik pilot, 77 ışık | yaklaşık 3,5 dakikalık oyunda bitti |
| Uygulamanın ilk sayfası, düğme çubuklu bir araç, oyunun başlangıç ekranı | çizilmiş hâlde görüldü | bir düzeltmeden sonra gözle görülür kusur yok |

## Neler doğrulanmadı

- Diğer 67 araç bir kaynakla karşılaştırılmadı. Çelik için indirgeme katsayıları arandı ve açık bir kaynakta bulunamadı.
- Hiçbir araç, kendisine ilham veren çalışmanın yazarı tarafından doğrulanmadı.
- Ödüllü çalışmalar okunmadı.
- Ses (diziler, koro, sesli grafik, sese göre oyun) dinlenmedi.
- Ekranların çoğu çizilmiş hâlde görülmedi; gerçek bir telefonda hiçbir şey denenmedi.
- Rumence dışındaki 26 dilin çevirileri yapay zekâ destekli olup anadili konuşanlarca gözden geçirilmedi. Güven en düşük şu dillerde: Romani (č/š/ž'li yazım, Romanya'daki okul yazımı değil), Kırım Tatarcası (standart yazım, Dobruca yazımı değil), Yidiş ve Rusince'ye yakın Rusin dili (Prešov'a yakın biçimler); Arnavutça, Ermenice, Makedonca ve Sırpçada uzmanlık terimleri kontrol gerektirir. „Monte Carlo”, Kiril alfabeli dillerde de Latin harfleriyle bırakıldı.
- Zaman ekseni üzerindeki dayanak noktaları yaklaşıktır ve genel bilgiden konmuştur.

## Nasıl yardım edebilirsin

Ödüllü bir çalışmanın yazarıysan ya da bir alanda uzmansan, depoda aracın adını, neyin yanlış olduğunu ve doğru kaynağı belirten bir konu aç. Bu yolla düzeltilen araçlara, ad ve tarihle birlikte „yazar tarafından doğrulandı” notu eklenir.
