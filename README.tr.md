# LAURI

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 1.2.0 · **Son güncelleme:** 2026-12-11

**Durum:** ilk genel sürüm; araçlar uzmanlarca incelenmemiştir · **Çevrimdışı:** tam (her uygulama tek bir HTML dosyasıdır ve `file://` üzerinden çalışır)

**Canlı:** [tanıtım](https://chiuta.github.io/LAURI/) · [araçlar](https://chiuta.github.io/LAURI/app/) · [oyun](https://chiuta.github.io/LAURI/univers/)

**Romanya Akademisi'nin 2024 ödülleri, araçlara dönüştürüldü. Ve bir evrene.**

Ödüllü 77 eser, beş düzeyde 70 etkileşimli araç ve her eserin evrene bir katman eklediği bir oyun. İki tek dosyalı uygulama, çevrimdışı, hesapsız.

Gezinme ve araç adları: **English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina** (27). Araç içerikleri (alanlar, sonuçlar, açıklamalar) ve oyun: **27 dilin hepsinde**; yalnızca bir aracı kullanırken hesaplanan metinler (cümle içindeki sayılar) **Rumanca** kalır.

## İçinde neler var

- **LAURI (`app/`)**: arama ve bölüm süzgeçleriyle 77 eserin tamamının kataloğu ve birim dönüşümlerinden simülasyonlara ve pekiştirmeli öğrenmeye doğru sıralanmış 70 araç.
- **Her aracın altında**: yeniden üretilebilir kodlu hesap föyü, geriye doğru çözüm, Monte Carlo belirsizliği, duyarlılık ("neyin önemi var"), geçerlilik taraması, günlük, tahmin kapsülleri, ses veya braille olarak grafikler.
- **Araçlar arasında**: beş görev, bir değerler rafı, bir zincir boyunca yeniden hesaplanan canlı bağlantılar ve kendi aracınızı bir formülden tanımladığınız bir atölye.
- **Grup kararı**: yan yana SAW, TOPSIS, VIKOR ve COPRAS, üyeler arasındaki görüş ayrılığı haritası ve yöntemlerin kör testi.
- **Universul laurilor (`univers/`)**: 14 katmanda dingin bir uçuş; toplanan her eser yıldızlar, bir gezegen, yaşam, kentler, kutup ışıkları ekler. Araçlardan gelen bir "evren kodu" oyunun sabitlerini değiştirir. Deneysel sesle oynama kipi.

## Dürüst sınırlar

- Araçlar, her eserin konusundan veya türünden esinlenen basitleştirilmiş öğretim modelleridir. Okunmamış olan eserleri yeniden üretmezler.
- 70 aracın yalnızca 3'ü bir kaynakla karşılaştırıldı (yakınsama ölçütleri, usul süreleri, Rumen braille'i); hiçbiri eserin yazarınca denetlenmedi. Her araç güven düzeyini gösterir.
- Braille aracı, yayın öncesi sürümlerde ă, â ve ț harflerini yanlış yazıyordu; 1.0.0'dan önce iki kaynağa göre düzeltildi.
- Her aracın otomatik olarak açılmasıyla ve oyunun bir otopilot çalıştırmasıyla sınandı; yalnızca birkaç ekran gözle incelendi ve ses dinlenmedi.
- Tıbbi, hukuki, mali veya mühendislik tavsiyesi değildir.

## Kullanım

`index.html` (tanıtım), `app/index.html` (araçlar) veya `univers/index.html` (oyun) dosyasını herhangi bir modern tarayıcıda açın. Hiçbir şey kurulmaz ve hiçbir yere hiçbir şey gönderilmez; değerler tarayıcının yerel depolamasında kalır.

## Test

`npm install && npm test` her aracı jsdom'da açar ve bilinen birkaç sonucu denetler (Node 24 veya daha yenisi).

## Belgeler

[Kullanım kılavuzu](docs/i18n/tr/GHID.md) · [Araçların ve eserlerinin listesi](docs/UNELTE.md) · [Doğrulama durumu](docs/i18n/tr/VERIFICARE.md) · [Değişiklik günlüğü](CHANGELOG.md) (Rumanca).

## Listenin kaynağı

Romanya Akademisi'nin 9 ve 10 Aralık 2026'da verilen 2024 ödülleri duyurusu. "Verilmedi" olarak işaretlenen ödüller dışarıda bırakılmıştır.

## Lisans

[Apache-2.0](LICENSE) © 2026 Alexandru-Ionuț Chiuță (Alexio).
