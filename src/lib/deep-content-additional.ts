import type { DeepTopic, TopicContent } from "./deep-content";
import type { MythBlock } from "@/components/site/MythPage";

const quran = (surahAr: string, surahEn: string, surahNumber: number, ayah: string) => ({ type: "quran" as const, surahAr, surahEn, surahNumber, ayah });
const hadith = { type: "hadith" as const, collectionAr: "الترمذي", collectionEn: "Jami' at-Tirmidhi", number: "3895", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/tirmidhi:3895" };
const sources = {
  women: [[quran("النساء", "An-Nisa'", 4, "19"), hadith], [quran("النور", "An-Nur", 24, "30-31")], [quran("النساء", "An-Nisa'", 4, "11")]],
  jihad: [[quran("العنكبوت", "Al-'Ankabut", 29, "69")], [quran("البقرة", "Al-Baqarah", 2, "190")], [quran("المائدة", "Al-Ma'idah", 5, "32")]],
  science: [[quran("الأنبياء", "Al-Anbiya'", 21, "30")], [quran("الذاريات", "Adh-Dhariyat", 51, "47")], [quran("الملك", "Al-Mulk", 67, "3")]],
  atheism: [[quran("الطور", "At-Tur", 52, "35")], [quran("الملك", "Al-Mulk", 67, "2")], [quran("فصلت", "Fussilat", 41, "53")]],
};

type Triple = [string, string, string];
type TopicDraft = { eyebrow: string; title: string; intro: string; description: string; answers: [Triple, Triple, Triple] };
function page(draft: TopicDraft, citations: MythBlock["citations"][]): TopicContent {
  return {
    eyebrow: draft.eyebrow, title: draft.title, intro: draft.intro,
    meta: { title: `${draft.title} | Al-Bayyinah`, description: draft.description },
    blocks: draft.answers.map(([myth, reality, body], i) => ({ myth, reality, body: [body], citations: citations[i] })),
  };
}

const DRAFTS: Record<"az" | "tr" | "id" | "ur", Record<DeepTopic, TopicDraft>> = {
  az: {
    "women-in-islam": { eyebrow: "El-mar2a fel-Islam", title: "Karamet el-mar2a w 7o2oo2ha", intro: "As2ela 3an el-7egab wel-mirath wel-zawag: ne2ra el-nosoos w nefarre2 ben el-deen w tasarrofat el-nas.", description: "As2ela 3an 7o2oo2 el-mar2a fel-Islam ma3 ayat wel-7adeeth.", answers: [
      ["El-Islam ma eddash el-mar2a 7o2oo2.", "El-Qur'an y2arr el-mirath wel-mal wel-mo3amala bel-ma3roof.", "Sourat el-Nisa 4:19 betamr bel-mo3ashara bel-ma3roof; wel-Nabi ﷺ wassaa bel-e7san lel-zawgat. El-ta2seer fe tatbee2 el-7o2oo2 mesh daleel 3ala enn el-nass byesma7 beh."],
      ["El-7egab ma3nah enn el-7eshma 3ala el-set bas.", "El-Qur'an yekhatab el-reggala awelan bel-ghadd men el-basar, w ba3dein yekhatab el-settat.", "E2ra el-Nour 24:30-31 fe siya2hom. El-ekrah wel-aza ma yenfa3sh yetbarraro besm el-deen; as2el 3an tafaseel el-7okm men 3alem mowthoo2."],
      ["El-mirath dayman nos lel-reggala.", "El-ansiba betetghayyar 7asab el-qaraba wel-wagabat el-maleyya.", "El-Nisa 4:11 betewadda7 7ala mo7addada, mesh kol 7alat el-mirath. Fe 7alat el-mar2a betakhd zay el-ragel aw aktar; el-ta2seem lazem yetsab 7asab kol waratha."],
    ] },
    jihad: { eyebrow: "Ma3na el-gehad", title: "El-gehad w 7oromet el-e3teda2", intro: "El-kelma ma3naha bazl el-gohd; wel-qetal leh 7odood, mesh taree2 le 2eza el-abreya.", description: "Ma3na el-gehad, 7odood el-qetal, w 7oromet 2atl el-madaniyeen.", answers: [
      ["El-gehad ya3ni 2atl ay 7ad mesh Muslim.", "El-gehad a3amm men el-qetal, w el-ekrah fel-deen mamnou3.", "El-3ankaboot 29:69 betetkallem 3an elli byegahdo fe taree2 Allah. Ma yenfa3sh nesawee ben kol ma3ani el-gehad wel-qetal."],
      ["El-qetal fel-Islam ma lehosh dawabet.", "El-Qur'an yenha 3an el-e3teda2, 7atta fe waqt el-qetal.", "El-Ba2ara 2:190: 2atlo elli byo2atlookom wala te3tado. El-aya lazem tet2ra fe siya2ha w el-a7kam el-motta3alle2a beha."],
      ["2atl el-madaniyeen momken yetbarrar bel-deen.", "El-3edwan 3ala el-abreya mamnou3, wel-ghaya ma tebarrarsh el-zolm.", "El-Ma2eda 5:32 beto2akked 7ormet el-nafs. Mesh masmoo7 lel-afrad yefrado el-3onf aw ye7akmo 3ala 7ayat el-nas."],
    ] },
    "science-quran": { eyebrow: "El-Qur'an wel-3elm", title: "Ayat lel-ta2ammol, mesh ketab feezya", intro: "El-ayat betda3i lel-tafakkor; el-tafaseer el-3elmeyya momken tetghayyar, fa man7awwelhash le baraheen 2at3eyya.", description: "2era2a motawazena le ayat el-kawn wel-3elm fel-Qur'an.", answers: [
      ["El-Qur'an malosh da3wa lel-tafakkor fel-kawn.", "El-Qur'an byed3i lel-nazar fel-khal2 wel-7aya.", "El-Anbeya 21:30 betezkor el-sama wel-ard wel-ma2. Ne2raha bel-tafseer w nefarre2 ben el-nass wel-fardeya el-3elmeyya."],
      ["Ay aya 3an el-sama betesbet nazareyya 3elmeyya mo3ayana.", "El-rabt bel-3elm ye7tagh ta7affoz w siya2.", "El-Dhareyat 51:47 aya fe bina2 el-sama; tafseer lafzaha ma yenfa3sh yen7aser fe namoozag feezya wa7ed."],
      ["El-3elm wel-eeman lazm yet3aredo.", "El-ba7th fel-kawn wel-ta2ammol fel-ayat momken yegtem3o.", "El-Molk 67:3 byed3i en el-ensan yenzoor lel-sama marrat. El-nass el-deeni mesh badel 3an el-tagroba el-3elmeyya."],
    ] },
    "atheism-response": { eyebrow: "7ewar ma3 el-el7ad", title: "As2ela 3an Allah wel-kawn", intro: "So2al el-wogood wel-sharr wel-3elm ye7tagh 7ewar hadi men gheir takhween.", description: "7ewar 3a2li motawazen 3an el-khale2 wel-sharr wel-3elm.", answers: [
      ["Momken el-kawn yetwaged men gheir ay so2al.", "So2al asbab el-wogood so2al falsafi mashroo3.", "El-Tour 52:35 byes2al: homma etkhal2o men gheir shay2, wala homma el-khale2een? El-aya da3wa lel-tafakkor, mesh badel 3an el-7ewar."],
      ["Wogood el-alam ye3ni enn so2al el-3adl malosh egaba.", "El-Islam byerbot el-mas2oleyya bel-7aya wel-akhra.", "El-Molk 67:2 yezkor el-7aya wel-mawt ka ebtila2. El-kalam da ma yelghish waga3 el-mot2allem wala el-wageb enna nesa3do."],
      ["El-3elm yegawb 3ala kol so2al 3an el-ma3na.", "El-3elm byedros ezay el-ashya2 beteshtaghal; as2elet el-ma3na mo7taga 7ewar tani.", "Fossilat 41:53 beted3i lel-nazar fel-afaq wel-anfos; mafeesh sabab nekhalet ben el-daleel el-tagrebi wel-ta2ammol el-falsafi."],
    ] },
  },
  tr: {
    "women-in-islam": { eyebrow: "İslam'da kadın", title: "Kadınların hakları ve onuru", intro: "Örtünme, miras ve evlilikle ilgili soruları metinler ve uygulamalar arasındaki farkı gözeterek ele alıyoruz.", description: "İslam'da kadınların hakları hakkında ayet ve hadislerle açıklamalar.", answers: [
      ["İslam kadına mülkiyet hakkı tanımaz.", "Kur'an, kadınların mal ve miras hakkını tanır.", "Nisâ 4:19 iyi geçinmeyi emreder. Peygamber ﷺ aileye iyi davranmayı öğütlemiştir; toplumdaki haksızlıklar dinî bir izin değildir."],
      ["İffet sadece kadınlardan beklenir.", "Kur'an önce erkeklere, sonra kadınlara hitap eder.", "Nûr 24:30-31'i bağlamında okuyun. Örtünmeyle ilgili fıkhî ayrıntılar için güvenilir bir âlime başvurun; zorbalık savunulamaz."],
      ["Kadın her mirasta erkeğin yarısını alır.", "Paylar akrabalık derecesine ve duruma göre değişir.", "Nisâ 4:11 belirli miras durumlarını düzenler. Bütün miraslarda tek bir oran yoktur; kişisel paylaşım için uzman görüşü gerekir."],
    ] },
    jihad: { eyebrow: "Cihadın anlamı", title: "Çaba ve savaşın sınırları", intro: "Cihad çaba göstermektir; silahlı çatışmanın da saldırıyı yasaklayan kuralları vardır.", description: "Cihadın anlamı ve sivillere saldırı yasağı hakkında kaynaklı açıklama.", answers: [
      ["Cihad bütün gayrimüslimlerle savaş demektir.", "Cihad, savaştan daha geniş bir çaba kavramıdır.", "Ankebût 29:69 Allah yolunda çabalamayı anlatır. Din konusunda zorlama ve herkese karşı savaş aynı şey değildir."],
      ["Savaşın hiçbir sınırı yoktur.", "Kur'an haddi aşmayı açıkça yasaklar.", "Bakara 2:190: 'Sizinle savaşanlarla savaşın, fakat haddi aşmayın.' Ayet bağlamından koparılmamalıdır."],
      ["Masumları öldürmek din adına haklı gösterilebilir.", "Masum cana saldırı meşru değildir.", "Mâide 5:32 canın dokunulmazlığını vurgular. Bireylerin kendi başlarına şiddet uygulama yetkisi yoktur."],
    ] },
    "science-quran": { eyebrow: "Kur'an ve bilim", title: "Düşünmeye çağıran ayetler", intro: "Kur'an evren üzerinde düşünmeye çağırır; değişebilen bilimsel yorumları kesin kanıt gibi sunmuyoruz.", description: "Kur'an'daki evren ayetlerine ihtiyatlı bir bakış.", answers: [
      ["Kur'an tabiat üzerinde düşünmeye çağırmaz.", "Kur'an yaratılış üzerinde düşünmeye davet eder.", "Enbiyâ 21:30 gökler, yer ve suyu anar. Ayeti tefsiriyle okuyup modern modellerle bire bir özdeşleştirmemek gerekir."],
      ["Her gök ayeti tek bir bilimsel teoriyi doğrular.", "Bilimsel bağlantılar dikkat ve bağlam gerektirir.", "Zâriyât 51:47 göğün inşasından söz eder; farklı tefsirleri tek bir fizik modeline indirgemeyelim."],
      ["Bilim ile iman mutlaka çatışır.", "Bilimsel araştırma ve tefekkür birlikte yürüyebilir.", "Mülk 67:3 göklere tekrar tekrar bakmaya çağırır; dinî metin deneysel araştırmanın yerine geçmez."],
    ] },
    "atheism-response": { eyebrow: "Ateizmle diyalog", title: "Tanrı, acı ve anlam soruları", intro: "Zor sorular sakin ve saygılı bir diyalogu hak eder.", description: "Yaratıcı, kötülük ve bilim hakkında saygılı bir tartışma.", answers: [
      ["Evrenin varlığı hakkında soru sormaya gerek yoktur.", "Varlığın nedeni felsefî olarak tartışılabilir.", "Tûr 52:35: 'Yoktan mı yaratıldılar, yoksa yaratan kendileri mi?' Bu düşünmeye davettir, tartışmanın sonu değil."],
      ["Acı varsa adalet hakkında konuşulamaz.", "İslam sorumluluğu dünya hayatı ve ahiretle ilişkilendirir.", "Mülk 67:2 hayatı bir imtihan olarak anar; bu, acı çekenin ıstırabını küçümsemek veya yardımı ihmal etmek anlamına gelmez."],
      ["Bilim anlamla ilgili bütün soruları çözer.", "Bilim işleyişi inceler; anlam soruları ayrıca konuşulabilir.", "Fussilet 41:53 dış dünyaya ve insana bakmaya çağırır. Deneysel kanıt ile felsefî düşünceyi karıştırmayalım."],
    ] },
  },
  id: {
    "women-in-islam": { eyebrow: "Perempuan dalam Islam", title: "Martabat dan hak perempuan", intro: "Pertanyaan tentang hijab, warisan, dan pernikahan dibahas dengan membedakan ajaran dari praktik yang tidak adil.", description: "Hak perempuan dalam Islam dengan rujukan Al-Qur'an dan hadis.", answers: [
      ["Islam tidak memberi perempuan hak milik.", "Al-Qur'an mengakui hak perempuan atas harta dan warisan.", "An-Nisa 4:19 memerintahkan perlakuan yang baik. Nabi ﷺ juga menganjurkan kebaikan kepada keluarga; pelanggaran hak bukan ajaran agama."],
      ["Menjaga kesopanan hanya tugas perempuan.", "Al-Qur'an terlebih dahulu menyapa laki-laki lalu perempuan.", "Baca An-Nur 24:30-31 dalam konteksnya. Soal hukum rinci perlu ditanyakan kepada ulama tepercaya; paksaan dan kekerasan tidak dibenarkan."],
      ["Perempuan selalu mendapat setengah warisan laki-laki.", "Bagian warisan berubah sesuai hubungan keluarga dan keadaan.", "An-Nisa 4:11 membahas keadaan tertentu, bukan semua kasus. Pembagian pribadi perlu nasihat ahli faraid."],
    ] },
    jihad: { eyebrow: "Makna jihad", title: "Ikhtiar dan batas peperangan", intro: "Jihad berarti bersungguh-sungguh; konflik bersenjata pun dibatasi larangan melampaui batas.", description: "Makna jihad dan larangan menyerang orang tak bersalah.", answers: [
      ["Jihad berarti memerangi semua non-Muslim.", "Jihad lebih luas daripada peperangan.", "Al-Ankabut 29:69 berbicara tentang berjuang di jalan Allah. Mengajak kepada agama tidak berarti memaksa orang lain."],
      ["Peperangan dalam Islam tanpa aturan.", "Al-Qur'an melarang tindakan melampaui batas.", "Al-Baqarah 2:190 menyebut orang yang memerangi kalian dan melarang melampaui batas. Ayat harus dibaca dalam konteksnya."],
      ["Membunuh warga sipil bisa dibenarkan atas nama agama.", "Menyerang jiwa tak bersalah tidak dibenarkan.", "Al-Ma'idah 5:32 menekankan kehormatan nyawa. Individu tidak berhak melakukan kekerasan semaunya."],
    ] },
    "science-quran": { eyebrow: "Al-Qur'an dan sains", title: "Ayat untuk direnungkan", intro: "Al-Qur'an mengajak merenungkan alam; tafsir ilmiah yang berubah tidak diperlakukan sebagai bukti mutlak.", description: "Pembacaan hati-hati atas ayat alam dalam Al-Qur'an.", answers: [
      ["Al-Qur'an tidak mengajak memikirkan alam.", "Al-Qur'an mengundang manusia mengamati ciptaan.", "Al-Anbiya 21:30 menyebut langit, bumi, dan air. Bacalah bersama tafsir, tanpa menyamakan setiap frasa dengan teori modern."],
      ["Setiap ayat tentang langit membuktikan satu teori ilmiah.", "Hubungan dengan sains memerlukan kehati-hatian.", "Adz-Dzariyat 51:47 membahas langit; makna ayat tidak boleh dibatasi pada satu model fisika."],
      ["Sains dan iman pasti bertentangan.", "Penelitian dan perenungan dapat berjalan bersama.", "Al-Mulk 67:3 mengajak melihat langit kembali; teks agama tidak menggantikan metode eksperimen."],
    ] },
    "atheism-response": { eyebrow: "Dialog tentang ateisme", title: "Pertanyaan tentang Tuhan dan makna", intro: "Pertanyaan tentang keberadaan, penderitaan, dan sains layak dijawab dengan hormat.", description: "Dialog hormat tentang Pencipta, penderitaan, dan sains.", answers: [
      ["Tidak perlu bertanya mengapa alam semesta ada.", "Asal keberadaan adalah pertanyaan filsafat yang sah.", "At-Tur 52:35 bertanya apakah manusia tercipta tanpa sebab atau menciptakan dirinya sendiri. Ini ajakan berpikir, bukan akhir dialog."],
      ["Penderitaan membuat pembicaraan tentang keadilan mustahil.", "Islam menghubungkan tanggung jawab dengan dunia dan akhirat.", "Al-Mulk 67:2 menyebut hidup sebagai ujian; ini tidak mengurangi rasa sakit seseorang atau kewajiban kita menolongnya."],
      ["Sains menjawab semua pertanyaan tentang makna.", "Sains mengkaji cara kerja alam; makna dapat dibicarakan secara tersendiri.", "Fussilat 41:53 mengajak melihat alam dan diri. Bukti eksperimen dan renungan filsafat punya peran berbeda."],
    ] },
  },
  ur: {
    "women-in-islam": { eyebrow: "اسلام میں عورت", title: "عورت کی عزت اور حقوق", intro: "حجاب، وراثت اور نکاح کے سوالات میں دینی نصوص اور لوگوں کے غلط طرزِ عمل میں فرق ضروری ہے۔", description: "اسلام میں عورت کے حقوق: قرآن و حدیث کے حوالوں کے ساتھ۔", answers: [
      ["اسلام عورت کو مال کا حق نہیں دیتا۔", "قرآن عورت کے مال اور وراثت کے حق کو تسلیم کرتا ہے۔", "النساء 4:19 بھلے طریقے سے رہنے کی ہدایت دیتی ہے۔ نبی ﷺ نے اہلِ خانہ سے حسنِ سلوک کی تعلیم دی؛ معاشرتی ظلم دین کا حکم نہیں۔"],
      ["حیا صرف عورت کے لیے ہے۔", "قرآن پہلے مردوں پھر عورتوں کو مخاطب کرتا ہے۔", "النور 24:30-31 سیاق کے ساتھ پڑھیے۔ حجاب کے فقہی مسائل میں معتبر عالم سے رجوع کیجیے؛ جبر و اذیت درست نہیں۔"],
      ["عورت ہمیشہ مرد سے آدھا حصہ پاتی ہے۔", "وراثت کے حصے رشتے اور صورتِ حال کے مطابق بدلتے ہیں۔", "النساء 4:11 ایک خاص صورت بیان کرتی ہے، تمام صورتیں نہیں۔ ذاتی تقسیم کے لیے علمِ فرائض کے ماہر سے رجوع کریں۔"],
    ] },
    jihad: { eyebrow: "جہاد کا مفہوم", title: "کوشش اور جنگ کی حدود", intro: "جہاد کوشش کا نام ہے؛ مسلح تصادم بھی زیادتی کی ممانعت کے تابع ہے۔", description: "جہاد کا مفہوم اور بے گناہوں پر حملے کی ممانعت۔", answers: [
      ["جہاد کا مطلب ہر غیر مسلم سے جنگ ہے۔", "جہاد جنگ سے وسیع تر مفہوم رکھتا ہے۔", "العنکبوت 29:69 اللہ کی راہ میں کوشش کا ذکر کرتی ہے۔ دعوت، کسی کو مذہب قبول کرنے پر مجبور کرنا نہیں۔"],
      ["جنگ کے کوئی ضابطے نہیں۔", "قرآن حد سے بڑھنے کو منع کرتا ہے۔", "البقرۃ 2:190 میں لڑنے والوں سے لڑنے اور زیادتی نہ کرنے کا حکم ہے۔ آیت کو اس کے سیاق میں پڑھیے۔"],
      ["بے گناہوں کا قتل دین کے نام پر جائز ہے۔", "بے گناہ جان پر حملہ جائز نہیں۔", "المائدہ 5:32 جان کی حرمت واضح کرتی ہے۔ کسی فرد کو خود سے تشدد کی اجازت نہیں۔"],
    ] },
    "science-quran": { eyebrow: "قرآن اور سائنس", title: "غور و فکر کی آیات", intro: "قرآن کائنات پر غور کی دعوت دیتا ہے؛ بدلنے والی سائنسی تعبیر کو قطعی دینی دلیل نہیں بناتے۔", description: "کائنات سے متعلق قرآنی آیات کا محتاط مطالعہ۔", answers: [
      ["قرآن فطرت پر غور کی دعوت نہیں دیتا۔", "قرآن تخلیق پر غور کی دعوت دیتا ہے۔", "الانبیاء 21:30 میں آسمان، زمین اور پانی کا ذکر ہے۔ تفسیر کے ساتھ پڑھیے، کسی جدید نظریے پر زبردستی منطبق نہ کیجیے۔"],
      ["آسمان سے متعلق ہر آیت ایک سائنسی نظریہ ثابت کرتی ہے۔", "سائنس سے ربط میں سیاق اور احتیاط ضروری ہے۔", "الذاریات 51:47 میں آسمان کی تعمیر کا ذکر ہے؛ مفہوم کو ایک طبعی ماڈل تک محدود نہ کریں۔"],
      ["سائنس اور ایمان لازماً متضاد ہیں۔", "تحقیق اور غور و فکر ساتھ چل سکتے ہیں۔", "الملک 67:3 آسمان کو بار بار دیکھنے کی دعوت دیتی ہے؛ دینی متن تجرباتی تحقیق کا بدل نہیں۔"],
    ] },
    "atheism-response": { eyebrow: "الحاد سے گفتگو", title: "خدا، تکلیف اور معنی کے سوالات", intro: "وجود، تکلیف اور سائنس کے مشکل سوالات پُرسکون اور بااحترام مکالمے کے مستحق ہیں۔", description: "خالق، تکلیف اور سائنس کے بارے میں بااحترام گفتگو۔", answers: [
      ["کائنات کے وجود پر سوال کی ضرورت نہیں۔", "وجود کی بنیاد ایک جائز فلسفیانہ سوال ہے۔", "الطور 52:35 پوچھتی ہے: کیا وہ خود بخود پیدا ہوگئے یا خود خالق ہیں؟ یہ غور کی دعوت ہے، گفتگو کا خاتمہ نہیں۔"],
      ["تکلیف ہو تو انصاف پر بات نہیں ہوسکتی۔", "اسلام ذمہ داری کو دنیا اور آخرت سے جوڑتا ہے۔", "الملک 67:2 زندگی کو آزمائش کہتی ہے؛ یہ کسی دکھی انسان کے درد کو کم سمجھنے یا مدد سے غفلت کا جواز نہیں۔"],
      ["سائنس معنی کے سب سوال حل کر دیتی ہے۔", "سائنس طریقۂ کار جانچتی ہے؛ معنی پر الگ گفتگو ہوسکتی ہے۔", "فصلت 41:53 آفاق و انفس پر نظر ڈالنے کی دعوت دیتی ہے؛ تجرباتی ثبوت اور فلسفیانہ فکر کو خلط ملط نہ کریں۔"],
    ] },
  },
};

export const ADDITIONAL_DEEP_CONTENT: Record<keyof typeof DRAFTS, Record<DeepTopic, TopicContent>> = Object.fromEntries(
  Object.entries(DRAFTS).map(([lang, topics]) => [lang, {
    "women-in-islam": page(topics["women-in-islam"], sources.women),
    jihad: page(topics.jihad, sources.jihad),
    "science-quran": page(topics["science-quran"], sources.science),
    "atheism-response": page(topics["atheism-response"], sources.atheism),
  }]),
) as Record<keyof typeof DRAFTS, Record<DeepTopic, TopicContent>>;
