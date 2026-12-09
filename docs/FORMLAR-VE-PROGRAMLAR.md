# Öğrenci Öğrenim sayfası: program seçici (KA131 / KA171 / Global) ve Formlar

## Yapı
`ogrenci-ogrenim.html` (ve `en/`) üstte üç program düğmesi gösterir: **Erasmus+ KA131**, **Erasmus+ KA171**, **Global Değişim**. Düğmeye basınca soldaki sekmeler o programa göre değişir. Menüye yeni öğe eklenmedi.
- KA131 sekmeleri: eski sekmeler (şartlar, başvuru, kriterler, hibe, süreç, kurumlar). SSS ve eski bağlantılardaki `#hibe`, `#surec` gibi adresler aynen çalışır.
- KA171 sekmeleri: `#ka171-nedir`, `#ka171-basvuru`, `#ka171-hibe`, `#ka171-surec`
- Global sekmeleri: `#global-nedir`, `#global-sartlar`, `#global-secim`, `#global-surec`
- Ortak sekme: `#formlar` (tüm programlarda görünür)

## İçerik kaynakları (güncel tutulması gerekenler)
- **KA171:** 2025 KA171 öğrenim hareketliliği 1. çağrı ilanı (Myongji University, Ekonomi ve Finans; 700 €/ay, 1 hibeli kontenjan). Her yeni KA171 çağrısında sayfadaki "Bilgilerin geçerliliği" kutusu, hibe tutarları ve kurum/bölüm bilgisi güncellenmelidir.
- **Global Değişim:** Global Değişim Programları Yönergesi (YÖN.REK.07, Rev. 02, 14.11.2024). Yönergenin daha yeni bir sürümü (ör. 29.08 tarihli, birim adı "Daire Başkanlığı") yayımlandıysa şu maddeleri karşılaştırın: GNO sınırları (2.20 / 2.70), en az 24 AKTS, mülakat ve 69 puan eşiği, yerleştirme puanı hesabı, 5 puan kesintileri, itiraz süresi (3 iş günü), çift anadal ifadesi.
- Sayfada **ofis tarafından teyit edilmesi gerekenler**: Global Değişim'de hibe/destek olup olmadığı (sayfada "yönergede hibe düzenlemesi yok" yazıyor), Ders Transfer ve İntibak Formu'nun nereden alınacağı, KA171'de dil sınavı/itiraz tarihleri (sayfada tarih yok, çağrıya bırakıldı).

## Formlar (`data/forms.js`)
4 form tanımlı (FR.UIDB.01, .03, .05, .07). Dosya adları **boş**; kartlarda "Dosya yakında eklenecek" görünür.
1. Dosyayı `assets/forms/` klasörüne koyun.
2. `data/forms.js` içinde ilgili formun `file: ""` alanına dosya adını yazın (örn. `file: "FR.UIDB.01.docx"`).
3. Buton otomatik "İndir (Word)" olur (.docx/.doc Word, .pdf PDF, .xlsx Excel).
Yeni form için bloğu kopyalayın. Dosya adında klasör yolu (`/`, `..`) kullanmayın.

## Partner listesi: son güncelleme tarihi
`data/partners-updated.js` içindeki tek satırı (`window.FBU_PARTNERS_UPDATED = "2026-12-09";`) listeyi her güncellediğinizde değiştirin. Partner Kurumlar sayfasında "Son güncelleme: …" olarak görünür. Veri dönüştürücü bu dosyaya dokunmaz.
