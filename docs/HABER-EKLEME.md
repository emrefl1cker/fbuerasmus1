# Haber ekleme (Instagram gönderisinden) — haber-ekle.html

Yerel araç (siteye yüklenmez). Instagram gönderisini siteye haber olarak ekler; API/token gerekmez.

1. `haber-ekle.html` dosyasını çift tıklayıp açın.
2. Sitedeki `data/duyurular.js` dosyasını seçin.
3. Instagram açıklamasını (caption) yapıştırın: başlık ve özet otomatik çıkar (etiketler ve baştaki emoji atılır). Düzeltin.
4. Gönderi fotoğrafını kaydedip seçin (aracın içinde 1000 px genişliğe küçültülür). Tarih, yer, isteğe bağlı İngilizce alanlar ve gönderi linkini girin.
5. **Haberi listeye ekle** → **indir**. `duyurular.js` dosyasını `data/` altına, görseli `assets/img/news/` altına koyun.

- İngilizce başlık boşsa haber İngilizce sayfada görünmez.
- Instagram linki doluysa haber kartında "Instagram'da gör ↗" bağlantısı çıkar.
- Yer boşsa kartta konum satırı gösterilmez.
- Araç mevcut haberleri düzenleme/silme de destekler.

## Görsel ve kart düzeni
- Haber görselleri **4:5 (1000×1250 px)** kabul edilir; araç yüklenen fotoğrafı otomatik bu boyuta getirir. 4:5 olmayan görsel ortadan kırpılır ve uyarı çıkar.
- Anasayfada son **4 haber** (dar ekranda 2), haberler sayfasında 3'lü galeri görünümü kullanılır. Görsel kırpılmadan tam görünür.
- Anasayfada başlık en fazla 2, açıklama en fazla 3 satır gösterilir (CSS ile kısaltılır); haberler sayfasında açıklama 5 satıra kadar.
- Eski örnek haberlerdeki yatay görseller 4:5 kartta ortadan kırpılır; gerçek Instagram görselleriyle değiştirin.
