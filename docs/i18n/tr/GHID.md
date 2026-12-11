# Kullanım Kılavuzu

LAURI'nin üç sayfası var: tanıtım (`index.html`), araçlar (`app/index.html`) ve oyun (`univers/index.html`). Hepsi internetsiz, doğrudan dosyadan çalışır.

## Araçlar

1. **Bir araç seç.** Dönüşümlerden simülasyonlara uzanan beş düzeyli ızgaradan seçersin. Adın altında düzeyi ve güven derecesini görürsün: „kaynakla karşılaştırıldı” veya „genel bilgiden”.
2. **Alanları değiştir.** Sonuç anında yeniden hesaplanır, değerler tarayıcıda saklanır. „Başlangıç değerleri” bunları sıfırlar.
3. **Aracın altındaki düğmeleri kullan:**

| Düğme | Ne yapar |
|---|---|
| Hesap sayfası | Girdiler, sonuç, modelin sınırları ve herkesin hesabı yeniden yapabileceği bir `L1.…` kodu |
| Tersten ara | İstediğin sonucu belirlersin; araç bir alanın değerini arar |
| Belirsizlik | Girdileri değiştirilmiş 400 simülasyon; %90'lık aralığı alırsın |
| Neler önemli | Alanlar, +%10'da sonucu ne kadar oynattıklarına göre sıralanır |
| Geçerlilik | Her alanın hangi değerleri arasında formülün hâlâ sonuç verdiği |
| Rafa koy | Sonucu, tek dokunuşla başka bir araca koymak için saklar |
| Alan bağla | Alan, her açılışta başka bir aracın güncel sonucunu alır |
| Günce | Hesabı, yeniden yapılabileceği güncelere kaydeder |
| Tahmin kapsülü | Bir tahmini belirli bir tarihe kadar mühürler, sonra hatanı ölçer |
| Grafiği dinle, Braille grafik | Grafiğin ilk eğrisi, ses olarak ya da braille noktaları matrisi olarak |
| Müzik motifi | Sonucun rakamları, pentatonik bir dizide çalınır |

Ters arama, belirsizlik, „Neler önemli” ve „Geçerlilik” yalnızca sayısal sonuçlu ve rastgele simülasyonu olmayan araçlarda görünür (70'ten 33'ü).

## Araçların altındaki bölümler

- **Görevler:** birkaç araç gerektiren beş problem, işaretlenebilir adımlarla.
- **Derin zaman ekseni:** çalışmaların incelediği şeyin zamanda nerede durduğu. Dayanak noktaları yaklaşıktır.
- **Senin evrenin:** dört değer, oyun için bir `U1-…` koduna dönüşür; iki kod çaprazlanabilir.
- **Yazar mührü:** bir çalışmanın yazarından aracı doğrulamasını istediğin mektubun taslağı.
- **Sürüm:** kataloğu JSON olarak dışa aktarır ya da başka bir yılın ödül listesini yükler.
- **Canlı zincir:** birbirine bağlı araçların çizimi.
- **Günce ve kapsüller:** saklanan hesaplar ve mühürlü tahminler.
- **Araç atölyesi:** alanlardan ve bir formülden yeni bir araç yazarsın.

### Atölye dili

```
nume: Viteza medie
distanta = 120
timp = 1.5
rezultat = distanta / timp
unitate: km/h
```

`+ - * / ^`, parantezler, `pi`, `e` ve `sqrt ln log exp sin cos tan abs min max round` işlevlerine izin verilir. Başka her şey reddedilir. Araç, bir `A1.…` kodu olarak gönderilir.

### Grupta karar

„Karar” aracında her üye kendi ağırlıklarını belirler ve `P1.…` kodunu kopyalar. Kodları toplayan kişi bunları tek tek yapıştırır; grubun ayrıştığı ölçütü ve anlaşmazlığın kazananı değiştirip değiştirmediğini görür.

## „Defne Evreni” oyunu

- Parmağını ya da imleci bir ışığın üstünde tut, gemi ona doğru yönelir; ok tuşları da çalışır.
- Her katmanın kendi uçuş yasası vardır. Dünya katmanında bir korelasyon grafiği ışığın yönünü gösterir; Araç katmanında gemi bir vinç yükü gibi sallanır.
- „Sese göre” en yakın ışığı kulaklıkta çalar: konuma göre sol–sağ, yüksekliğe göre daha yukarıdan ya da aşağıdan, yaklaştıkça giderek sıklaşarak. Bu kip deneyseldir.
- Başlangıç ekranında LAURI'den bir evren kodu ya da kataloğun başka bir sürümünü yapıştırabilirsin.
- „Gökyüzü haritası” takımyıldızlarını SVG olarak verir; kopyalanıp yazdırılabilir.

## Verilerin

Her şey tarayıcının yerel depolamasında kalır: değerler, günce, kapsüller, atölye araçları, oyun ilerlemesi. Hiçbir şey hiçbir yere gönderilmez. Tarayıcıdan sitenin verilerini silmek hepsini siler.
