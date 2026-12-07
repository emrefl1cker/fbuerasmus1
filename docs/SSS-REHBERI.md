# SSS (Sık Sorulan Sorular) — Nasıl güncellenir?

- Sayfalar: `sss.html` ve `en/sss.html` (ikisi de aynı veriyi kullanır).
- **Tek düzenlenecek dosya:** `data/sss.js` — Türkçe ve İngilizce metinler yan yana durur.
- Arayüz kodu: `sss.js`. Stiller: `style.css` içinde "SSS" bölümü.

## Soru ekleme
İlgili kategorinin `items` listesine bir blok kopyala:

```js
{ q: { tr: "Soru?", en: "Question?" },
  a: { tr: "<p>Cevap</p>", en: "<p>Answer</p>" } }
```

- Cevapta HTML kullanılabilir (`<p>`, `<ul>`, `<strong>`, `<a>`).
- İç bağlantıları sayfa adıyla yaz: `ogrenci-ogrenim.html#hibe` (TR ve EN sayfada aynen çalışır).
- Rehber sayfası sekmeleri: `#sartlar`, `#basvuru`, `#kriterler`, `#hibe`, `#surec`.
- **Tutar ve tarih yazma.** Her çağrıda değişir; ilgili sayfaya bağlantı ver.

## Kategori ekleme
Aynı yapıda `{ id, title:{tr,en}, items:[…] }` bloğu ekle. Üstteki çip menüsü otomatik oluşur.

## Kontrol listesi (her yeni çağrıdan sonra)
- GNO sınırları, 12 ay kuralı, staj süresi (60/90 gün), puan oranları hâlâ geçerli mi?
- Cevaplardaki "2026 çağrısı" gibi yıl ifadeleri güncel mi?
