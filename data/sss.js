/* SSS (SIK SORULAN SORULAR) VERİSİ — TR + EN tek dosyada.
   Yeni soru eklemek için ilgili kategorinin items listesine bir blok kopyala:
     { q: { tr: "Soru?", en: "Question?" }, a: { tr: "<p>Cevap</p>", en: "<p>Answer</p>" } }
   - Cevap HTML olabilir: <p>, <ul><li>, <strong>, <a href="ogrenci-ogrenim.html#hibe">…</a>
   - Bağlantıları sayfa adıyla yaz (başında / veya ../ olmadan); /en/ sayfasında da aynen çalışır.
   - Rehber sayfalarındaki sekmelere #sartlar, #basvuru, #kriterler, #hibe, #surec ile doğrudan gidilir.
   - Yeni kategori için aynı yapıda { id, title:{tr,en}, items:[…] } bloğu ekle; chip menü otomatik oluşur.
   - Tutarları ve takvimleri BURAYA YAZMA; ilanlar her çağrıda değişir. İlgili sayfaya bağlantı ver. */
window.FBU_SSS = [
    {
        id: "basvuru",
        title: { tr: "Başvuru ve Uygunluk", en: "Applying and Eligibility" },
        items: [
            {
                q: { tr: "Kimler Erasmus+ öğrenim hareketliliğine başvurabilir?", en: "Who can apply for Erasmus+ study mobility?" },
                a: {
                    tr: "<p>Fenerbahçe Üniversitesi'nde tam zamanlı ön lisans, lisans veya lisansüstü öğrenci olmanız gerekir. İncelenen 2026 KA131 ilanında asgari genel not ortalaması ön lisans/lisans için <strong>2.20/4.00</strong>, lisansüstü için <strong>2.50/4.00</strong>'dır. Şartlar çağrıya göre değişebilir; güncel ilan esastır.</p><p>Ayrıntılar: <a href=\"ogrenci-ogrenim.html#sartlar\">Öğrenci Öğrenim – Başvuru Şartları</a></p>",
                    en: "<p>You must be a full-time associate, bachelor's or graduate student at Fenerbahçe University. In the 2026 KA131 call reviewed, the minimum GPA is <strong>2.20/4.00</strong> for associate/bachelor's and <strong>2.50/4.00</strong> for graduate students. Conditions may change between calls; the current call text prevails.</p><p>Details: <a href=\"ogrenci-ogrenim.html#sartlar\">Student Mobility for Studies – Eligibility</a></p>"
                }
            },
            {
                q: { tr: "KA131, KA171 ve Global Değişim arasındaki fark nedir?", en: "What is the difference between KA131, KA171 and Global Exchange?" },
                a: {
                    tr: "<p><strong>KA131</strong>, Erasmus+ program ülkelerindeki (Avrupa) anlaşmalı üniversitelerle yapılan hareketliliktir. <strong>KA171</strong>, program dışı üçüncü ülkelerdeki ikili anlaşmalı kurumlarla 2–12 aylık Erasmus+ hareketliliğidir. <strong>Global Değişim</strong> ise Erasmus+ dışında, üniversitenin ikili anlaşmalarla yürüttüğü ve kendi yönergesiyle düzenlenen programdır.</p><p><a href=\"ogrenci-ogrenim.html\">Öğrenci Öğrenim sayfasında</a> üç program arasında geçiş yapabilirsiniz.</p>",
                    en: "<p><strong>KA131</strong> is mobility with partner universities in Erasmus+ programme countries (Europe). <strong>KA171</strong> is 2–12 month Erasmus+ mobility with bilateral partner institutions in non-programme third countries. <strong>Global Exchange</strong> is outside Erasmus+: a programme run through the university's bilateral agreements and regulated by its own directive.</p><p>You can switch between the three programmes on the <a href=\"ogrenci-ogrenim.html\">Study Mobility page</a>.</p>"
                }
            },
            {
                q: { tr: "Başvuru nereden ve nasıl yapılır?", en: "Where and how do I apply?" },
                a: {
                    tr: "<p>Başvurular <strong>TurnaPortal</strong> (turnaportal.ua.gov.tr) üzerinden, e-Devlet kimlik doğrulamasıyla yapılır. Başvuru tarihleri, sınav takvimi ve belge şartları ilgili çağrının ilan sayfasında yayımlanır.</p><p><a href=\"ogrenci-ogrenim.html#basvuru\">Adım adım başvuru rehberi</a> · <a href=\"duyurular-haberler.html\">Güncel ilanlar</a></p>",
                    en: "<p>Applications are submitted through <strong>TurnaPortal</strong> (turnaportal.ua.gov.tr) with e-Devlet authentication. Application dates, the exam schedule and document requirements are published on the page of the relevant call.</p><p><a href=\"ogrenci-ogrenim.html#basvuru\">Step-by-step application guide</a> · <a href=\"duyurular-haberler.html\">Current calls</a></p>"
                }
            },
            {
                q: { tr: "Başvuruya hangi transkripti yüklemeliyim?", en: "Which transcript should I upload?" },
                a: {
                    tr: "<p>QR kodlu, doğrulanabilir ve başvuru döneminde alınmış bir transkript PDF olarak yüklenmelidir. İncelenen öğrenim ilanına göre OIS önizleme transkriptleri kabul edilmemektedir.</p>",
                    en: "<p>Upload a verifiable transcript with a QR code, obtained during the application period, as a PDF. According to the study call reviewed, OIS preview transcripts are not accepted.</p>"
                }
            },
            {
                q: { tr: "Hazırlık veya birinci sınıftaysam başvurabilir miyim?", en: "Can I apply if I am a preparatory-year or first-year student?" },
                a: {
                    tr: "<p>Genel not ortalaması henüz oluşmamış öğrenciler için önceki mezuniyet notunun kullanımı ilgili çağrı koşullarına göre belirlenir. Bu nedenle başvurmadan önce güncel ilandaki ilgili maddeyi kontrol edin.</p>",
                    en: "<p>For students who do not yet have a GPA, whether a previous graduation grade can be used depends on the conditions of the relevant call. Please check the relevant clause of the current call before applying.</p>"
                }
            },
            {
                q: { tr: "Kaydımı dondurduysam başvurabilir miyim?", en: "Can I apply if my enrolment is frozen?" },
                a: {
                    tr: "<p>Kayıt dondurulan dönemde başvuru yapılabilir; ancak kayıt dondurulan dönemde hareketlilik gerçekleştirilemez.</p>",
                    en: "<p>You can apply during a period of frozen enrolment, but the mobility itself cannot take place during that period.</p>"
                }
            }
        ]
    },
    {
        id: "secim",
        title: { tr: "Seçim ve Puanlama", en: "Selection and Scoring" },
        items: [
            {
                q: { tr: "Adaylar nasıl sıralanıyor?", en: "How are candidates ranked?" },
                a: {
                    tr: "<p>İncelenen 2026 KA131 ilanlarında puanın <strong>%50'si akademik başarıdan (GNO)</strong>, <strong>%50'si yabancı dil puanından</strong> oluşur. Bazı durumlarda ek puan verilir veya puan düşürülür; tüm kalemler tabloda yer alır.</p><p><a href=\"ogrenci-ogrenim.html#kriterler\">Seçim kriterleri ve puanlama tablosu</a></p>",
                    en: "<p>In the 2026 KA131 calls reviewed, <strong>50% of the score is academic achievement (GPA)</strong> and <strong>50% is the foreign language score</strong>. Bonus points or deductions apply in some cases; all items are listed in the table.</p><p><a href=\"ogrenci-ogrenim.html#kriterler\">Selection criteria and scoring table</a></p>"
                }
            },
            {
                q: { tr: "Daha önce Erasmus+ yaptıysam tekrar başvurabilir miyim?", en: "Can I apply again if I have already done an Erasmus+ mobility?" },
                a: {
                    tr: "<p>Aynı öğrenim kademesinde öğrenim ve staj hareketliliklerinin toplamı, hibeli veya hibesiz olmasına bakılmaksızın genel olarak <strong>12 ayı</strong> geçemez. Aynı proje türünde ve aynı kademede daha önce yararlanmış olmak puandan düşüş getirir.</p>",
                    en: "<p>The total of study and traineeship mobilities at the same study level may generally not exceed <strong>12 months</strong>, whether funded or not. Having previously benefited from the same project type at the same level also results in a score deduction.</p>"
                }
            },
            {
                q: { tr: "Yerleştirmem kesin kabul anlamına gelir mi?", en: "Does my placement mean I am definitely accepted?" },
                a: {
                    tr: "<p>Hayır. Üniversite içi yerleştirme, ev sahibi kurumdan kesin kabul alındığı anlamına gelmez. Ev sahibi kurumların kabul koşullarını ve ders tekliflerini takip etmek adayın sorumluluğundadır.</p>",
                    en: "<p>No. Placement within the university does not mean final acceptance by the host institution. It is the candidate's responsibility to follow the host institution's admission requirements and course offers.</p>"
                }
            },
            {
                q: { tr: "Kazandığım hakkı gelecek yıla devredebilir miyim?", en: "Can I carry my place over to the following academic year?" },
                a: {
                    tr: "<p>Hayır. Bir akademik yıl için kazanılan hareketlilik hakkı başka bir akademik yıla otomatik devredilmez.</p>",
                    en: "<p>No. A mobility place won for one academic year is not automatically carried over to another academic year.</p>"
                }
            }
        ]
    },
    {
        id: "kurum",
        title: { tr: "Kurumlar ve Staj", en: "Institutions and Traineeships" },
        items: [
            {
                q: { tr: "Hangi üniversitelere gidebilirim?", en: "Which universities can I go to?" },
                a: {
                    tr: "<p>Öğrenim hareketliliği yalnızca kayıtlı olduğunuz bölüm veya programla kurumlararası anlaşması bulunan kurumlarda yapılabilir. Listeye <a href=\"partner-kurumlar.html\">Partner Kurumlar</a> sayfasından ulaşabilirsiniz.</p>",
                    en: "<p>Study mobility is only possible at institutions that have an inter-institutional agreement covering your department or programme. You can find the list on the <a href=\"partner-kurumlar.html\">Partner Institutions</a> page.</p>"
                }
            },
            {
                q: { tr: "Staj yerini kim bulur? Anlaşma gerekli mi?", en: "Who finds the traineeship placement? Is an agreement required?" },
                a: {
                    tr: "<p>Staj yeri bulma sorumluluğu öğrencidedir. İlgili program koşullarını sağlayan ev sahibi kuruluşla kurumlararası anlaşma şartı aranmaz.</p><p><a href=\"ogrenci-staj.html#tavsiyeler\">Staj yeri bulma rehberi</a></p>",
                    en: "<p>Finding a traineeship placement is the student's responsibility. No inter-institutional agreement is required with a host organisation that meets the programme conditions.</p><p><a href=\"ogrenci-staj.html#tavsiyeler\">Guide to finding a traineeship</a></p>"
                }
            },
            {
                q: { tr: "Staj ne kadar sürmeli?", en: "How long must a traineeship last?" },
                a: {
                    tr: "<p>İncelenen 2026 staj çağrısında staj en az <strong>60 gün</strong> olmalı, hibe en fazla <strong>90 gün</strong> için verilir. Faaliyet süresi ile hibeli süre aynı olmak zorunda değildir.</p>",
                    en: "<p>In the 2026 traineeship call reviewed, a traineeship must last at least <strong>60 days</strong>, and funding is provided for a maximum of <strong>90 days</strong>. The activity period and the funded period do not have to be identical.</p>"
                }
            },
            {
                q: { tr: "Kabul mektubunda neler yazmalı?", en: "What must the acceptance letter contain?" },
                a: {
                    tr: "<p>Stajın Erasmus+ öğrenci staj hareketliliği kapsamında yürütüleceği, başlangıç ve bitiş tarihleri, staj konusu veya pozisyonu, ev sahibi kuruluşun bilgileri ve kabulü onaylayan kişinin adı, görevi ve iletişim bilgileri yer almalıdır. Başvuru sırasında geçerli bir kabul mektubu sunmak 2026 çağrısında ek puan sağlamıştır.</p><p><a href=\"ogrenci-staj.html#basvuru\">Staj başvuru ve belge rehberi</a></p>",
                    en: "<p>It must state that the traineeship is carried out under Erasmus+ student traineeship mobility, the start and end dates, the topic or position, the host organisation's details, and the name, title and contact details of the person confirming the acceptance. In the 2026 call, submitting a valid acceptance letter at application earned bonus points.</p><p><a href=\"ogrenci-staj.html#basvuru\">Traineeship application and documents guide</a></p>"
                }
            }
        ]
    },
    {
        id: "hibe",
        title: { tr: "Hibe ve Not Dönüşümü", en: "Grants and Grade Conversion" },
        items: [
            {
                q: { tr: "Hibe miktarı ne kadar?", en: "How much is the grant?" },
                a: {
                    tr: "<p>Aylık destek tutarları ülke grubuna göre belirlenir ve her çağrıda yeniden yayımlanır. Güncel tutarlar için ilgili rehber sayfalarına bakın:</p><ul><li><a href=\"ogrenci-ogrenim.html#hibe\">Öğrenim hibesi</a></li><li><a href=\"ogrenci-staj.html#hibe\">Staj hibesi</a></li><li><a href=\"personel-dersverme.html#hibe\">Personel ders verme</a> · <a href=\"personel-egitimalma.html#hibe\">Personel eğitim alma</a></li></ul>",
                    en: "<p>Monthly support amounts depend on the country group and are re-published with every call. Please see the relevant guide pages for the current amounts:</p><ul><li><a href=\"ogrenci-ogrenim.html#hibe\">Study grant</a></li><li><a href=\"ogrenci-staj.html#hibe\">Traineeship grant</a></li><li><a href=\"personel-dersverme.html#hibe\">Staff teaching</a> · <a href=\"personel-egitimalma.html#hibe\">Staff training</a></li></ul>"
                }
            },
            {
                q: { tr: "Yurtdışında aldığım notlar nasıl dönüştürülür?", en: "How are my grades from abroad converted?" },
                a: {
                    tr: "<p>Notlar, karşı kurumun transkriptindeki not sistemi 4'lük sisteme çevrildikten sonra FBU harf notu eş değerlik tablosuna göre uyarlanır.</p><p><a href=\"aktsnotdonusum.html\">AKTS Not Dönüşüm Tablosu</a></p>",
                    en: "<p>Once the grade system on the host institution's transcript is expressed on a 4-point scale, grades are converted using the FBU letter grade equivalency table.</p><p><a href=\"aktsnotdonusum.html\">ECTS Grade Conversion Table</a></p>"
                }
            }
        ]
    },
    {
        id: "bip",
        title: { tr: "Karma Yoğun Programlar (BIP)", en: "Blended Intensive Programmes (BIP)" },
        items: [
            {
                q: { tr: "BIP nedir, klasik Erasmus+ hareketliliğinden farkı nedir?", en: "What is a BIP and how does it differ from classic Erasmus+ mobility?" },
                a: {
                    tr: "<p>BIP, en az üç program ülkesinden üç yükseköğretim kurumunun birlikte yürüttüğü kısa süreli bir programdır: <strong>5–30 gün fiziksel</strong> hareketlilik ve <strong>zorunlu çevrim içi</strong> bölüm, öğrenciler için toplamda en az 3 AKTS.</p><p><a href=\"bip.html\">BIP rehberi</a></p>",
                    en: "<p>A BIP is a short programme delivered jointly by at least three higher education institutions from three programme countries: a <strong>5–30 day physical</strong> mobility plus a <strong>mandatory online</strong> part, worth at least 3 ECTS for students.</p><p><a href=\"bip.html\">BIP guide</a></p>"
                }
            },
            {
                q: { tr: "BIP için ne kadar hibe verilir?", en: "How much grant is paid for a BIP?" },
                a: {
                    tr: "<p>Program Rehberi'ne göre fiziksel bölüm için günlük hibe verilir (1–14. gün 79 €, 15–30. gün 56 €); çevrim içi bölüm hibe kapsamında değildir. Güncel tutarlar için ilgili BIP ilanına bakın.</p><p><a href=\"bip.html#hibe\">BIP hibe ve destekler</a></p>",
                    en: "<p>According to the Programme Guide, a daily grant is paid for the physical part (days 1–14: €79, days 15–30: €56); the online part is not funded. See the relevant BIP call for current amounts.</p><p><a href=\"bip.html#hibe\">BIP grants and support</a></p>"
                }
            }
        ]
    },
    {
        id: "iletisim",
        title: { tr: "Sorum Burada Yok", en: "My Question Is Not Here" },
        items: [
            {
                q: { tr: "Uluslararası Ofis'e nasıl ulaşırım?", en: "How can I reach the International Office?" },
                a: {
                    tr: "<p>E-posta: <a href=\"mailto:erasmus@fbu.edu.tr\">erasmus@fbu.edu.tr</a><br>Telefon: 0216 910 19 07 / 1993<br>Çalışma saatleri: Pazartesi – Cuma, 08:30 – 17:30</p>",
                    en: "<p>Email: <a href=\"mailto:erasmus@fbu.edu.tr\">erasmus@fbu.edu.tr</a><br>Phone: 0216 910 19 07 / 1993<br>Working hours: Monday – Friday, 08:30 – 17:30</p>"
                }
            }
        ]
    }
];
