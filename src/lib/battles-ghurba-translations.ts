import { ADDITIONAL_DEEP_CONTENT } from "./deep-content-additional";
import type { TranslationTrust } from "./page-translations";

type Locale = "ar" | "az" | "tr" | "id" | "ur";
type Text = { title: string; summary: string; body: string };
const pending: Record<Locale, string> = {
  ar: "أُعدّ هذا النص بمساعدة الذكاء الاصطناعي. لم تتم مراجعته البشرية والشرعية بعد. إيراد الآيات والأحاديث والمراجع لا يعني اعتماد النص أو التحقق من جميع استنتاجاته. هذا محتوى تعريفي عام، وليس فتوى لحالة شخصية.",
  az: "أُعدّ هذا النص بمساعدة الذكاء الاصطناعي؛ لم يراجعه بعد مترجم بشري ولا عالم مؤهل. ذكر المصادر لا يعني اعتماد النص شرعيًا.",
  tr: "Bu metin yapay zekâ yardımıyla hazırlanmıştır; henüz bir insan çevirmen veya yetkin din âlimi tarafından incelenmemiştir. Kaynakların gösterilmesi dinî onay anlamına gelmez.",
  id: "Teks ini disusun dengan bantuan AI dan belum ditinjau oleh penerjemah manusia atau ahli agama yang kompeten. Rujukan bukan pengesahan keagamaan atas teks ini.",
  ur: "یہ متن مصنوعی ذہانت کی مدد سے تیار ہوا ہے؛ ابھی کسی انسانی مترجم یا اہل عالم نے جائزہ نہیں لیا۔ مآخذ کا ذکر شرعی توثیق نہیں ہے۔",
};
const trust: TranslationTrust = { translator: "", reviewer: "", reviewedAt: "", certainty: "informational", sources: 0 };

const battles: Record<Locale, Text> = {
  ar: {
    title: "الغزوات في سياق السيرة", summary: "مدخل إلى بدر وأُحد والخندق والحديبية وفتح مكة، مع التفريق بين التاريخ والحكم الشرعي.",
    body: `ما المقصود بالغزوات؟
يُطلق أهل السيرة عادةً الغزوة على حملة خرج فيها النبي ﷺ، سواء وقع قتال أم لم يقع، وتُسمّى البعثة التي لم يخرج فيها سرية. تختلف الأعداد باختلاف طريقة العدّ. تُقرأ هذه الأحداث في سياق الاضطهاد بمكة والهجرة إلى المدينة والعلاقات والعهود بين الجماعات، لا بوصفها إذنًا مفتوحًا بالعنف.

محطات لفهم التاريخ
بحسب المشهور في كتب السيرة، وقعت بدر في السنة الثانية للهجرة، وأُحد في الثالثة، والخندق في الخامسة. هذه التواريخ من الروايات التاريخية، وليست تواريخ يذكرها القرآن. يذكر القرآن بدرًا بالاسم (آل عمران: ١٢٣)، وتُفسَّر آيات منها آل عمران: ١٥٢ في سياق أُحد، وتتناول سورة الأحزاب أحداث الحصار وما اتصل به (الأحزاب: ٩–٢٧). لا تُختزل جميع الحملات في سبب واحد؛ بل تُدرس أسباب كل واقعة ورواياتها ونتائجها على حدة.

السلم والعهود جزء من السيرة
بحسب كتب السيرة، كان صلح الحديبية في السنة السادسة للهجرة، وفتح مكة في الثامنة. قال الله تعالى: ﴿إنا فتحنا لك فتحًا مبينًا﴾ (الفتح: ١)، وفسّر كثير من المفسرين الفتح هنا بصلح الحديبية، مع ورود أقوال أخرى. والسيرة لا تقتصر على المعارك؛ ففيها العبادة والتعليم والصلح والوفاء بالعهود، كما تتطلب دراسة الحروب تناول آثارها الإنسانية دون تهوين. ينهى القرآن عن الاعتداء (البقرة: ١٩٠)، وثبت نهي النبي ﷺ عن قتل النساء والصبيان في الحرب (صحيح البخاري: ٣٠١٥). وهذه إحالات إلى نصوص تحتاج إلى فهم سياقها وشرحها، وليست عرضًا كاملًا لأحكام الحرب.

كيف أقرأ رواية عن معركة؟
فرّق بين الآية والحديث الثابت والرواية التاريخية التي تحتاج فحصًا. لا تنقل قصة مشهورة على أنها صحيحة لمجرد شهرتها. ابدأ بكتاب سيرة مثل الرحيق المختوم ثم راجع المصادر المتخصصة. الوقائع التاريخية ليست تفويضًا للأفراد أو الجماعات بالقتال؛ هذا مدخل تعريفي لا فتوى ولا إرشاد عملي للحرب.`,
  },
  az: {
    title: "El-ghazawat fe siya2 el-seera", summary: "Madkhal le Badr, O7od, el-Khandaq, el-7odeibeyya w fat7 Makka, ma3 el-far2 ben el-tareekh wel-7okm el-shar3i.",
    body: `Ya3ni eh ghazwa?
Fe kotob el-seera, el-ghazwa 3adatan 7amla kharag feeha el-Nabi, sawa2 7asal qetal aw la2. El-ba3tha elli ma kharagsh feeha betetsamma sareyya. El-a3dad betekhtalef 7asab taree2et el-3add. Ne2ra el-a7dath fe siya2 el-edtehad fe Makka, el-hegra lel-Madina, wel-3elaqat wel-3ohood; mesh tasree7 maftoo7 lel-3onf.

Ma7attat tareekheyya
Badr kanet fe sanat 2 hegri, O7od fe 3, wel-Khandaq fe 5. El-Qur'an yezkor Badr (3:123), doroos O7od (3:152), w 7esar el-Madina (33:9–27). Mesh kol el-7amalat leha sabab wa7ed; sabab kol 7adath w masadero yetdreso lwa7dohom.

El-sol7 wel-3ohood
Sol7 el-7odeibeyya fe sanat 6 kan ettefa2 mohem ma3 Qoreish; fat7 Makka kan fe 8. El-Fat7 48:1 yezkor fat7 mobeen, wel-mofassereen yerbotooh bel-7odeibeyya. El-seera feeha 3ebada, ta3leem, ra7ma w sol7, mesh ma3arek bas. El-Qur'an yenha 3an el-e3teda2 (2:190), wel-Nabi naha 3an 2atl el-settat wel-atfal fe el-7arb (Sa7ee7 el-Bukhari 3015).

Ne2ra el-rewayat ezay?
Farre2 ben aya, 7adeeth thabet, w rewaya tareekheyya me7taga fa7s. El-shohra mesh daleel se77a. Ebda2 be ketab seera zay El-Ra7ee2 el-Makhtoum, w rag3 el-masader el-motakhassesa. El-tareekh mesh tafweed lel-afrad aw el-gama3at bel-qetal. Da madkhal ta3reefi, mesh fatwa wala ta3leemat 7arb.`,
  },
  tr: {
    title: "Siyer bağlamında gazveler", summary: "Bedir, Uhud, Hendek, Hudeybiye ve Mekke'nin fethine giriş; tarih ile dinî hükmü ayırt etmek.",
    body: `Gazve ne demektir?
Siyer eserlerinde gazve genellikle Peygamber'in katıldığı seferdir; çatışma yaşanması şart değildir. Katılmadığı birlik seferi seriyye olarak adlandırılır. Sayılar, sayım yöntemine göre değişir. Olaylar Mekke'deki baskı, Medine'ye hicret, topluluklar arası ilişkiler ve antlaşmalar bağlamında okunmalıdır; sınırsız şiddet izni değildir.

Tarihin başlıca durakları
Bedir hicretin ikinci, Uhud üçüncü, Hendek beşinci yılında gerçekleşti. Kur'an Bedir'e (3:123), Uhud'un derslerine (3:152) ve Medine kuşatmasına (33:9–27) değinir. Bütün seferleri tek nedene indirgemeyin; her olayın sebebi ve kaynakları ayrıca incelenmelidir.

Barış ve antlaşmalar
Altıncı yıldaki Hudeybiye, Kureyş ile önemli bir antlaşmaydı; Mekke sekizinci yılda fethedildi. Fetih 48:1'deki açık fethi müfessirler Hudeybiye ile ilişkilendirir. Siyer yalnız savaş değil; ibadet, eğitim, merhamet ve barışı da içerir. Kur'an haddi aşmayı yasaklar (2:190); Peygamber savaşta kadınların ve çocukların öldürülmesini yasaklamıştır (Sahih-i Buhari 3015).

Bir savaş rivayeti nasıl okunur?
Ayet, sabit hadis ve incelenmesi gereken tarihî rivayeti ayırt edin. Bir anlatının yaygınlığı doğruluğunu kanıtlamaz. Mühürlü Nektar gibi bir siyer kitabıyla başlayıp uzman kaynaklara başvurun. Tarihî olaylar bireylere veya gruplara savaş yetkisi vermez. Bu genel bir tanıtımdır, fetva veya savaş talimatı değildir.`,
  },
  id: {
    title: "Ghazwah dalam konteks sirah", summary: "Pengantar Badar, Uhud, Khandaq, Hudaibiyah, dan penaklukan Makkah; membedakan sejarah dari hukum agama.",
    body: `Apa yang dimaksud ghazwah?
Dalam sirah, ghazwah biasanya adalah ekspedisi yang diikuti Nabi, baik terjadi pertempuran maupun tidak. Ekspedisi yang tidak beliau ikuti disebut sariyyah. Jumlahnya berbeda sesuai cara menghitung. Peristiwa dibaca dalam konteks penindasan di Makkah, hijrah ke Madinah, hubungan antarkelompok, dan perjanjian; bukan izin kekerasan tanpa batas.

Tonggak sejarah
Badar terjadi pada tahun kedua Hijriah, Uhud tahun ketiga, dan Khandaq tahun kelima. Al-Qur'an menyinggung Badar (3:123), pelajaran Uhud (3:152), dan pengepungan Madinah (33:9–27). Jangan menyamakan sebab semua ekspedisi; sebab dan sumber tiap peristiwa perlu diteliti tersendiri.

Perdamaian dan perjanjian
Hudaibiyah pada tahun keenam merupakan perjanjian penting dengan Quraisy; Makkah ditaklukkan pada tahun kedelapan. Para mufasir mengaitkan kemenangan nyata dalam Al-Fath 48:1 dengan Hudaibiyah. Sirah juga memuat ibadah, pengajaran, kasih sayang, dan perdamaian. Al-Qur'an melarang melampaui batas (2:190); Nabi melarang pembunuhan perempuan dan anak dalam perang (Sahih al-Bukhari 3015).

Bagaimana membaca riwayat perang?
Bedakan ayat, hadis yang terbukti, dan riwayat sejarah yang perlu diperiksa. Popularitas cerita bukan bukti kesahihannya. Mulailah dengan Ar-Rahiq al-Makhtum, lalu periksa sumber khusus. Peristiwa sejarah tidak memberi individu atau kelompok wewenang berperang. Ini pengantar umum, bukan fatwa atau petunjuk melakukan perang.`,
  },
  ur: {
    title: "سیرت کے تناظر میں غزوات", summary: "بدر، اُحد، خندق، حدیبیہ اور فتح مکہ کا تعارف؛ تاریخ اور شرعی حکم میں فرق۔",
    body: `غزوہ کیا ہے؟
سیرت کی کتابوں میں عموماً غزوہ اس مہم کو کہتے ہیں جس میں نبی شریک ہوئے، چاہے لڑائی ہوئی ہو یا نہیں۔ جس مہم میں آپ شریک نہ ہوئے اسے سریہ کہتے ہیں۔ شمار کے طریقے سے تعداد بدل سکتی ہے۔ ان واقعات کو مکہ کے ظلم، مدینہ کی ہجرت، جماعتوں کے تعلقات اور معاہدوں کے تناظر میں پڑھیں؛ یہ بے قید تشدد کی اجازت نہیں۔

تاریخ کے اہم مراحل
بدر دو ہجری، اُحد تین ہجری اور خندق پانچ ہجری میں ہوئے۔ قرآن بدر (3:123)، اُحد کے اسباق (3:152) اور مدینہ کے محاصرے (33:9–27) کا ذکر کرتا ہے۔ تمام مہمات کو ایک ہی سبب تک محدود نہ کریں؛ ہر واقعے کے سبب اور مآخذ کو الگ جانچیں۔

صلح اور معاہدے
چھ ہجری میں حدیبیہ قریش کے ساتھ اہم معاہدہ تھا؛ فتح مکہ آٹھ ہجری میں ہوئی۔ مفسرین الفتح 48:1 کے فتحِ مبین کو حدیبیہ سے جوڑتے ہیں۔ سیرت صرف جنگ نہیں؛ عبادت، تعلیم، رحمت اور صلح بھی ہے۔ قرآن زیادتی سے روکتا ہے (2:190)؛ نبی نے جنگ میں عورتوں اور بچوں کے قتل سے منع فرمایا (صحیح البخاری 3015)۔

جنگ کی روایت کیسے پڑھیں؟
آیت، ثابت حدیث اور تحقیق طلب تاریخی روایت میں فرق کریں۔ قصے کی شہرت اس کی صحت کی دلیل نہیں۔ الرحیق المختوم جیسی سیرت سے آغاز کریں پھر تخصصی مآخذ دیکھیں۔ تاریخ افراد یا گروہوں کو جنگ کا اختیار نہیں دیتی۔ یہ عمومی تعارف ہے، فتویٰ یا جنگ کی عملی ہدایت نہیں۔`,
  },
};

const ghurba: Record<Locale, Text> = {
  ar: {
    title: "الغُربة والثبات دون عزلة", summary: "فهم حديث الغُربة والتعامل مع الوحدة بعد الإسلام، مع حفظ صلة الأهل والسلامة وطلب الدعم.",
    body: `ما معنى الغُربة؟
قال النبي ﷺ: «بدأ الإسلام غريبًا وسيعود كما بدأ غريبًا فطوبى للغرباء» (صحيح مسلم: ١٤٥). الغُربة الواردة في الحديث ليست مرادفًا لكل شعور نفسي بالوحدة، ولا يثبت بها فضل شخص أو جماعة لمجرد مخالفة الناس. ومن المعاني التربوية المستفادة منه الثبات على الدين عند قلة المعين، لا افتعال الاختلاف أو احتقار المجتمع. ويُرجع في تفصيل معناه إلى شروح الحديث، مع لزوم العدل وحسن الخلق.

إذا شعرت بالوحدة بعد الإسلام
قد تتغير عاداتك أو علاقتك بالمحيط، لكنك لا تحتاج إلى إتقان كل شيء فورًا أو محو ثقافتك المباحة. تعلّم الأساسيات تدريجيًا، وابحث عن مسجد موثوق أو رفقة آمنة بلغتك. ينهى القرآن عن السخرية وسوء الظن (الحجرات 49:11–12)؛ لا تجعل شعورك بالغربة سببًا لاتهام الآخرين أو الحكم على إيمانهم.

صلة الأهل وحسن التعامل
اختلاف الدين لا يوجب قطع العلاقة بالوالدين؛ يوصي القرآن بصحبتهما بالمعروف مع عدم الطاعة في الشرك (لقمان 31:15). ويجيز البر والعدل مع من لا يقاتلك بسبب دينك ولا يخرجك من دارك (الممتحنة 60:8). لا يلزم ترك العمل أو الدراسة أو جميع الأصدقاء؛ تُراعى الأحكام في المواقف المحددة بسؤال أهل العلم.

الدعم والسلامة
اختر من يحترم خصوصيتك وحدودك، ولا يضغط عليك لعزل نفسك عن أهلك، أو لدفع المال، أو لكشف معلوماتك الخاصة، أو لطاعة عمياء. إن كان إعلان إسلامك يعرضك للخطر فاطلب خطة آمنة مع شخص مؤهل؛ في الخطر العاجل اتصل بالطوارئ المحلية. الحزن المستمر يحتاج دعمًا متخصصًا، وليس دليل ضعف إيمان. هذا إرشاد عام لا فتوى شخصية.`,
  },
  az: {
    title: "El-ghorba wel-thabat men gheir 3ozla", summary: "Fahm 7adeeth el-ghorba w el-wa7da ba3d el-Islam, ma3 sela bel-ahl, salama w da3m.",
    body: `Ya3ni eh ghorba?
El-Nabi 2al en el-Islam bada2 ghareeb w haye3ood ghareeb, fa tooba lel-ghoraba2 (Sa7ee7 Muslim 145). El-7adeeth yeshagga3 3ala el-thabat lamma el-da3m ye2ell, mesh ennak tekhtalef 3amdan aw te7te2er el-mogtama3. Mesh kol wa7da daleel fadl, wala kol mokhalafa lel-nas daleel se77a; el-meezan el-7a2 wel-kholo2 el-7asan.

Law 7asseit bel-wa7da ba3d el-Islam
Momken 3adatak w 3elaqatak tetghayyar, bas mesh lazem tet2en kol 7aga fawran aw tem7i thaqaftak el-moba7a. Et3allem el-asaseyyat be tadarrug w dor 3ala masged mowthoo2 aw so7ba amna be loghtak. El-Qur'an yenha 3an el-sokhreya w soo2 el-zann (49:11–12). El-ghorba mesh sabab lel-etteham aw el-7okm 3ala iman el-nas.

El-ahl wel-mo3amala el-tayyeba
Ekhtelaf el-deen mesh sabab le qat3 el-waldein. Loqman 31:15 yewassi bel-so7ba bel-ma3roof men gheir ta3a fe el-sherk. El-Momta7ana 60:8 tesma7 bel-berr wel-3adl ma3 elli ma ye7arbaksh 3ashan deenak wala yotrodak men darak. Mesh lazem teseeb el-shoghl, el-derasa aw kol as7abak; es2al ahl el-3elm 3an el-mawaqef el-mo7addada.

El-da3m wel-salama
Ekhtar elli ye7tarem khosooseytak w ma yotlobsh qat3 ahlak, floos aw ta3a 3amya. Law e3lan Islamak feeh khatar, etlob khotta amna ma3 7ad mo2ahhal; fe khatar fawri ettesel bel-taware2 el-ma7alleyya. El-7ozn el-mostamer ye7tag da3m mokhtas, mesh daleel da3f iman. Da ershad 3am mesh fatwa shakhseyya.`,
  },
  tr: {
    title: "Yabancılık hissi: yalnızlaşmadan sebat", summary: "Gariplik hadisini anlamak, İslam'dan sonra yalnızlıkla baş etmek ve aile, güvenlik ve desteği korumak.",
    body: `Gariplik ne demektir?
Peygamber, İslam'ın garip başladığını ve yeniden garip olacağını, gariplere müjde olduğunu bildirmiştir (Sahih-i Müslim 145). Hadis desteğin azlığında sebatı teşvik eder; yapay farklılık veya toplumu küçümseme emri değildir. Her yalnızlık üstünlük, her çoğunluğa aykırılık doğruluk göstergesi değildir; ölçü hakikat ve güzel ahlaktır.

İslam'dan sonra yalnız hissediyorsanız
Alışkanlıklarınız ve ilişkileriniz değişebilir; her şeyi hemen öğrenmeniz veya meşru kültürünüzü silmeniz gerekmez. Temelleri adım adım öğrenin, güvenilir cami veya dilinizde güvenli arkadaşlık arayın. Kur'an alayı ve kötü zannı yasaklar (49:11–12). Yabancılık hissini insanları suçlamaya veya imanlarını yargılamaya dönüştürmeyin.

Aile bağları ve iyi davranış
Din farkı anne babayla bağı kesmeyi gerektirmez. Lokmân 31:15 şirke itaat etmeden onlarla iyi geçinmeyi öğütler. Mümtehine 60:8 dininiz yüzünden sizinle savaşmayan veya sizi yurdunuzdan çıkarmayanlara iyilik ve adaleti yasaklamaz. İş, eğitim veya bütün dostları bırakmak gerekmez; belirli durumların hükümlerini ehil kişilere danışın.

Destek ve güvenlik
Mahremiyetinize saygı duyan, aile bağlarını kesmenizi, para veya körü körüne itaat istemeyen kişiler seçin. İslam'ınızı açıklamak tehlikeliyse yetkin biriyle güvenli plan yapın; acil tehlikede yerel acil hizmetlere başvurun. Sürekli üzüntü uzman desteği gerektirebilir, iman zayıflığının kanıtı değildir. Bu genel rehberdir, kişisel fetva değildir.`,
  },
  id: {
    title: "Ghurba: teguh tanpa mengasingkan diri", summary: "Memahami hadis keterasingan dan menghadapi kesepian setelah masuk Islam dengan menjaga keluarga, keselamatan, dan dukungan.",
    body: `Apa makna ghurba?
Nabi menyatakan Islam bermula asing dan akan kembali asing; kabar baik bagi orang-orang yang asing (Sahih Muslim 145). Hadis menguatkan keteguhan ketika dukungan sedikit, bukan perintah sengaja berbeda atau merendahkan masyarakat. Tidak setiap kesepian berarti keutamaan dan tidak setiap perbedaan berarti kebenaran; ukurannya kebenaran dan akhlak baik.

Jika kesepian setelah masuk Islam
Kebiasaan dan hubungan dapat berubah, tetapi Anda tidak harus menguasai semuanya segera atau menghapus budaya yang dibolehkan. Pelajari dasar secara bertahap; cari masjid tepercaya atau pertemanan aman dalam bahasa Anda. Al-Qur'an melarang ejekan dan prasangka buruk (49:11–12). Jangan menjadikan keterasingan alasan menuduh atau menghakimi iman orang lain.

Keluarga dan hubungan baik
Perbedaan agama tidak mewajibkan memutus hubungan dengan orang tua. Luqman 31:15 mengajarkan menemani mereka dengan baik tanpa menaati kesyirikan. Al-Mumtahanah 60:8 membolehkan kebaikan dan keadilan kepada orang yang tidak memerangi karena agama atau mengusir Anda. Tidak harus meninggalkan pekerjaan, pendidikan, atau semua teman; tanyakan hukum situasi khusus kepada ahli.

Dukungan dan keselamatan
Pilih orang yang menghormati privasi, tidak menuntut memutus keluarga, uang, atau ketaatan buta. Bila mengumumkan keislaman berbahaya, susun rencana aman dengan orang kompeten; dalam bahaya segera hubungi layanan darurat setempat. Kesedihan menetap mungkin membutuhkan bantuan ahli, bukan bukti lemahnya iman. Ini panduan umum, bukan fatwa pribadi.`,
  },
  ur: {
    title: "غُربت: تنہائی اختیار کیے بغیر ثابت قدمی", summary: "اجنبیت کی حدیث اور اسلام کے بعد تنہائی کا سامنا؛ خاندان، سلامتی اور معاونت کا خیال۔",
    body: `غُربت کا مطلب کیا ہے؟
نبی نے فرمایا کہ اسلام اجنبی حالت میں شروع ہوا اور دوبارہ اجنبی ہوگا، پس اجنبیوں کے لیے خوش خبری ہے (صحیح مسلم 145)۔ حدیث کم معاونت میں ثابت قدمی کی ترغیب ہے، جان بوجھ کر الگ بننے یا معاشرے کو حقیر سمجھنے کا حکم نہیں۔ ہر تنہائی فضیلت اور ہر اختلاف حق کی علامت نہیں؛ معیار حق اور حسنِ اخلاق ہے۔

اسلام کے بعد تنہائی محسوس ہو
عادات اور تعلقات بدل سکتے ہیں، مگر فوراً ہر چیز سیکھنا یا اپنی جائز ثقافت مٹانا ضروری نہیں۔ بنیادی تعلیم بتدریج حاصل کریں، معتبر مسجد یا اپنی زبان میں محفوظ صحبت ڈھونڈیں۔ قرآن تمسخر اور بدگمانی سے روکتا ہے (49:11–12)۔ اجنبیت کو دوسروں پر الزام یا ان کے ایمان کے فیصلے کا سبب نہ بنائیں۔

خاندان اور حسنِ سلوک
مذہب کا فرق والدین سے تعلق توڑنا لازم نہیں کرتا۔ لقمان 31:15 شرک میں اطاعت کے بغیر ان کے ساتھ اچھا رہنے کی ہدایت دیتی ہے۔ الممتحنہ 60:8 ان سے نیکی اور انصاف کی اجازت دیتی ہے جو دین کے سبب جنگ یا بے دخلی نہ کریں۔ کام، تعلیم یا تمام دوست چھوڑنا لازم نہیں؛ مخصوص حالات کے احکام اہل علم سے پوچھیں۔

معاونت اور سلامتی
ایسے لوگ چنیں جو رازداری کا احترام کریں، خاندان توڑنے، رقم یا اندھی اطاعت کا مطالبہ نہ کریں۔ اسلام ظاہر کرنے سے خطرہ ہو تو اہل شخص کے ساتھ محفوظ منصوبہ بنائیں؛ فوری خطرے میں مقامی ہنگامی خدمات سے رابطہ کریں۔ مسلسل غم میں ماہر کی مدد درکار ہو سکتی ہے، یہ کمزور ایمان کی دلیل نہیں۔ یہ عمومی رہنمائی ہے، ذاتی فتویٰ نہیں۔`,
  },
};

export const BATTLES_GHURBA_TRANSLATIONS = [
  ...Object.entries(battles).map(([locale, row]) => ({ slug: "battles", locale, ...row, trust: { ...trust }, reviewNote: pending[locale as Locale] })),
  ...Object.entries(ghurba).map(([locale, row]) => ({ slug: "ghurba", locale, ...row, trust: { ...trust }, reviewNote: pending[locale as Locale] })),
  // Reuse the existing localized rebuttals rather than creating a second translation.
  ...Object.entries(ADDITIONAL_DEEP_CONTENT).flatMap(([locale, topics]) =>
    (["jihad", "women-in-islam"] as const).map((slug) => {
      const row = topics[slug];
      return { slug, locale, title: row.title, summary: row.intro, body: row.blocks.map((block) => [block.myth, block.reality, ...block.body].join("\n")).join("\n\n"), trust: { ...trust }, reviewNote: pending[locale as Locale] };
    }),
  ),
];