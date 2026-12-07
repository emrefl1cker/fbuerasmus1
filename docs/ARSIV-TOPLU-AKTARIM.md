# Eski ilanları toplu aktarma (arsiv-aktar.html)

Amaç: Eski web sitesindeki ilanları tek tek girmeden arşive eklemek. Her ilan için sadece başlık, birkaç bilgi ve bağlantılar girilir; ilan metni yazılmaz. Detay sayfasında "Eski ilan arşivi" kutusu ve bağlantı butonları görünür.

## Adımlar
1. `arsiv-sablon.xlsx` dosyasını açın, örnek satırları silip ilanlarınızı yazın (açılır listeler hazır).
2. `arsiv-aktar.html` dosyasını çift tıklayıp tarayıcıda açın (bilgisayarınızda çalışır, internet gerekmez).
3. 1. adım: sitedeki `data/ilanlar.js` dosyasını seçin.
4. 2. adım: **Excel dosyası seç (.xlsx)** ile doldurduğunuz şablonu doğrudan seçin. (İsterseniz hücreleri kopyalayıp kutuya yapıştırabilir veya CSV yükleyebilirsiniz.) Excel'deki gerçek tarih hücreleri de okunur.
5. 3. adım: Önizlemede sarı/kırmızı satırları kontrol edin, **Güncellenmiş ilanlar.js indir** deyin.
6. İndirilen dosyayı sitede `data/ilanlar.js` üzerine koyun.

## Kurallar
- Mevcut ilanlar silinmez; yeniler eklenir. Aynı başlık/yıl/program/tür ile tekrar aktarırsanız o kayıt güncellenir (çift kayıt olmaz).
- Hatalı satır (anlaşılmayan program, geçersiz tarih/link) önizlemede kırmızı görünür ve dosyaya eklenmez.
- Durum: **Aktif** → "Başvurular Açık", **Değerlendirmede** → "Değerlendirme Sürüyor", **Kapandı** → "Tamamlandı". Aktif ve değerlendirmedeki kayıtlar anasayfa kartlarında da görünür.
- Bağlantı olarak eski sitenin adresi kullanılabilir. Eski site kapanacaksa PDF'leri `assets/docs/ilanlar/` altına alıp bu yolu yazın.
- Bu araç `announcements.js` içindeki `legacyStatus` alanını kullanır; siteyi yayınlarken güncel `announcements.js` de yüklenmelidir.
