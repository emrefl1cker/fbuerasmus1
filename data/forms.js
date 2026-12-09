/* FORMLAR VE DİLEKÇELER (Öğrenci Öğrenim sayfası, "Formlar" sekmesi)
   Dosyaları assets/forms/ klasörüne koyun ve ilgili satırın "file" alanına DOSYA ADINI yazın.
   Örnek:  file: "FR.UIDB.01-Hareketlilik-Oncesi-Ders-Saydirma-Dilekcesi.docx"
   "file" boşsa kartta "Dosya yakında eklenecek" görünür; dosya adı yazıldığında indirme butonu otomatik çıkar.
   .docx / .doc / .pdf / .xlsx kullanılabilir; buton etiketi uzantıya göre değişir.
   Yeni form eklemek için bir bloğu kopyalayın. */
window.FBU_FORMS = [
    {
        code: "FR.UIDB.01",
        title: { tr: "Hareketlilik Öncesi Ders Saydırma Dilekçesi", en: "Pre-Mobility Course Recognition Petition" },
        when:  { tr: "Hareketlilik öncesi", en: "Before mobility" },
        desc:  { tr: "Karşı kurumda alacağınız derslerin Fenerbahçe Üniversitesi'ndeki karşılıklarının belirlenmesi için.", en: "To determine the equivalents at Fenerbahçe University of the courses you will take at the host institution." },
        file: ""
    },
    {
        code: "FR.UIDB.03",
        title: { tr: "Hareketlilik Sırası Ders Saydırma Dilekçesi", en: "During-Mobility Course Recognition Petition" },
        when:  { tr: "Hareketlilik sırasında", en: "During mobility" },
        desc:  { tr: "Karşı kurumda ders programınızda değişiklik yapıldığında.", en: "When your course programme at the host institution changes." },
        file: ""
    },
    {
        code: "FR.UIDB.05",
        title: { tr: "Hareketlilik Sonrası Ders Saydırma Dilekçesi", en: "Post-Mobility Course Recognition Petition" },
        when:  { tr: "Hareketlilik sonrası", en: "After mobility" },
        desc:  { tr: "Hareketlilik sonunda başarıyla tamamladığınız derslerin saydırılması için.", en: "For recognition of the courses you successfully completed at the end of mobility." },
        file: ""
    },
    {
        code: "FR.UIDB.07",
        title: { tr: "Hareketlilik Uzatma Formu", en: "Mobility Extension Form" },
        when:  { tr: "Süre uzatma", en: "Extension" },
        desc:  { tr: "Hareketlilik süresinin uzatılmasını talep etmek için.", en: "To request an extension of the mobility period." },
        file: ""
    }
];
