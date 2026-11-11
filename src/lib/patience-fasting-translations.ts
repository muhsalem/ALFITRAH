import type { TranslationTrust } from "./page-translations";

type Locale = "ar" | "az" | "tr" | "id" | "ur";
type Row = { title: string; summary: string; body: string };

const pending: Record<Locale, string> = {
  ar: "أُعدّ هذا النص بمساعدة الذكاء الاصطناعي. لم تتم مراجعته البشرية والشرعية بعد. إيراد الآيات والأحاديث والمراجع لا يعني اعتماد النص أو التحقق من جميع استنتاجاته. هذا محتوى تعريفي عام، وليس فتوى لحالة شخصية.",
  az: "أُعدّ هذا النص بمساعدة الذكاء الاصطناعي؛ لم يراجعه بعد مترجم بشري ولا عالم مؤهل. المراجع للرجوع إليها، وليست شهادة بمراجعة الترجمة.",
  tr: "Bu metin yapay zekâ yardımıyla hazırlanmıştır; henüz bir insan çevirmen veya yetkin din âlimi tarafından incelenmemiştir. Kaynakların gösterilmesi çevirinin onaylandığı anlamına gelmez.",
  id: "Teks ini disusun dengan bantuan AI dan belum ditinjau oleh penerjemah manusia atau ahli agama yang kompeten. Pencantuman rujukan bukan pengesahan terjemahan.",
  ur: "یہ متن مصنوعی ذہانت کی مدد سے تیار ہوا ہے؛ ابھی کسی انسانی مترجم یا اہل عالم نے اس کا جائزہ نہیں لیا۔ مآخذ کا ذکر ترجمے کی توثیق نہیں ہے۔",
};

const patience: Record<Locale, Row> = {
  ar: {
    title: "الصبر عند الابتلاء", summary: "معنى الصبر في الإسلام، والتعامل مع الحزن، وخطوات عملية للثبات دون إهمال السلامة أو العلاج.",
    body: `ما معنى الصبر؟
الصبر ثبات على طاعة الله، واجتناب للمعصية، وسعي إلى مواجهة البلاء بما يرضي الله، مع الأخذ بالأسباب وطلب العون. ولا يعني انعدام الألم أو كتمان المشاعر، ولا تُقاس به قيمة الإنسان من ظاهر حزنه. قال الله تعالى في جزء من الآية: ﴿استعينوا بالصبر والصلاة﴾ (البقرة: ١٥٣)، ووعد الصابرين بقوله: ﴿إنما يوفى الصابرون أجرهم بغير حساب﴾ (الزمر: ١٠).

هل الحزن ينافي الإيمان؟
الحزن والدموع لا ينفيان الصبر. عند وفاة ابنه إبراهيم، بكى النبي ﷺ وقال إن العين تدمع والقلب يحزن ولا نقول إلا ما يرضي ربنا (صحيح البخاري 1303). الشكوى إلى الله والدعاء وطلب الدعم أمور تختلف عن الاعتراض على الله. شدة الابتلاء ليست دليلًا على أن الله يكرهك، ولا يمكننا الجزم بسبب كل مصيبة.

كيف أبدأ؟
حافظ على الصلاة بحسب استطاعتك، وادع الله بكلمات صادقة، وتواصل مع شخص أمين. خذ بالأسباب المتاحة لحل المشكلة: الراحة والعلاج والمساعدة المختصة. وعند المصيبة، ومنها فقد عزيز، يمكنك أن تقول: ﴿إنا لله وإنا إليه راجعون﴾ (البقرة: ١٥٦). كتابة نعمة أو خطوة صغيرة نافعة اقتراح عملي، لا عبادة مخصوصة واجبة.

الصبر لا يعني قبول الأذى
لا يلزمك البقاء في عنف أو إساءة، أو ترك العلاج، أو السكوت عن حقك. اطلب الحماية والمساعدة؛ وفي خطر عاجل اتصل بالطوارئ المحلية. إذا طال الحزن أو عطّل حياتك فاستعن بمختص نفسي. النص إرشاد عام، والمسائل الشرعية الشخصية تحتاج عالمًا مؤهلًا.`,
  },
  az: {
    title: "El-sabr wa2t el-ebtela2", summary: "Ma3na el-sabr fe el-Islam, wel-ta3amol ma3 el-7ozn, men gheir ehmal el-salama aw el-3elag.",
    body: `Ya3ni eh sabr?
El-sabr thabat 3ala ta3et Allah, el-bo3d 3an el-ma3seya, w mowaghet el-ebtela2 men gheir kalam aw fe3l mo7arram. Mesh ma3nah ennak mate7esssh bel-alam aw tektem masha3rak. Allah beyed3o lel-este3ana bel-sabr wel-salah (2:153), w wa3ad el-sabreen be agr 3azeem (39:10).

Hal el-7ozn yedodd el-iman?
El-7ozn wel-domo3 mesh nafy lel-sabr. Lamma ebno Ibrahim etwafa, el-Nabi beka w bayyen en el-3ein tedma3 wel-alb ye7zan, w mane2oolsh ella elli yerdi Rabbena (Sa7ee7 el-Bukhari 1303). El-shakwa le Allah wel-do3a2 w talab el-da3m mesh zay el-e3terad 3ala Allah. Shiddet el-ebtela2 mesh daleel en Allah beyekrahak, w mane2darsh negzem be sabab kol moseeba.

Abda2 ezay?
7afez 3ala el-salah 7asab esteta3tak, ed3i Allah besed2, w kallim 7ad ameen. Khod bel-asbab: ra7a, 3elag, w mosa3adet mokhtas. 3and faqd 7ad 3azeez momken te2ool: "Enna le Allah w enna eleih rage3oon" (2:155–157). Ketabet ne3ma aw khatwa nafe3a eqtera7 3amali, mesh 3ebada makhsoosa wagba.

El-sabr mesh qobool el-aza
Mesh lazem tefdal fe 3onf aw esa2a, teseeb el-3elag, aw tesket 3an 7a2ak. Etlob 7emaya w mosa3ada; law fe khatar fawri ettesel bel-taware2 el-ma7alleyya. Law el-7ozn tal aw 3attal 7ayatak, es2al mokhtas nafsi. Da ershad 3am, wel-masa2el el-shar3eyya el-shakhseyya te7tag 3alem mo2ahhal.`,
  },
  tr: {
    title: "Zorluklar karşısında sabır", summary: "İslam'da sabır, üzüntüyle baş etmek ve güvenliği ya da tedaviyi ihmal etmeden sebat etmek.",
    body: `Sabır ne demektir?
Sabır, Allah'a itaatte sebat etmek, günahtan uzak durmak ve sıkıntıyı haram söz veya davranışa yönelmeden karşılamaktır. Acı hissetmemek veya duyguları bastırmak değildir. Allah sabır ve namazla yardım istemeyi öğütler (2:153) ve sabredenlere büyük ecir vadeder (39:10).

Üzüntü imana aykırı mı?
Üzüntü ve gözyaşı sabrı ortadan kaldırmaz. Oğlu İbrahim öldüğünde Peygamber ağladı; gözün yaşardığını, kalbin üzüldüğünü ve yalnız Rabbini razı eden sözleri söylediğini bildirdi (Sahih-i Buhari 1303). Allah'a derdini anlatmak, dua etmek ve destek istemek Allah'a itiraz etmekle aynı değildir. Ağır bir sıkıntı Allah'ın sizi sevmediğini göstermez; her musibetin nedenini kesin olarak bilemeyiz.

Nasıl başlayabilirim?
Gücünüz ölçüsünde namazı koruyun, içtenlikle dua edin ve güvenilir biriyle konuşun. Sorunu çözmek için dinlenme, tedavi ve uzman desteği gibi imkânlara başvurun. Bir kayıpta "Biz Allah'a aidiz ve O'na döneceğiz" diyebilirsiniz (2:155–157). Bir nimeti veya yararlı küçük bir adımı yazmak pratik bir öneridir, zorunlu özel bir ibadet değildir.

Sabır zarar görmeye razı olmak değildir
Şiddet veya istismar ortamında kalmak, tedaviyi bırakmak ya da hakkınızdan vazgeçmek zorunda değilsiniz. Koruma ve yardım isteyin; acil tehlikede yerel acil yardım hizmetine başvurun. Üzüntü uzun sürüyor veya hayatınızı aksatıyorsa ruh sağlığı uzmanından destek alın. Bu genel rehberdir; kişisel dinî meseleleri yetkin bir âlime danışın.`,
  },
  id: {
    title: "Sabar menghadapi ujian", summary: "Makna sabar dalam Islam, menghadapi kesedihan, dan tetap teguh tanpa mengabaikan keselamatan atau pengobatan.",
    body: `Apa itu sabar?
Sabar berarti teguh dalam ketaatan kepada Allah, menjauhi maksiat, dan menghadapi ujian tanpa ucapan atau perbuatan yang dilarang. Sabar bukan berarti tidak merasakan sakit atau memendam emosi. Allah mengajarkan meminta pertolongan melalui sabar dan salat (2:153), serta menjanjikan pahala besar bagi orang yang sabar (39:10).

Apakah sedih bertentangan dengan iman?
Kesedihan dan air mata tidak meniadakan kesabaran. Ketika putranya Ibrahim wafat, Nabi menangis dan menjelaskan bahwa mata meneteskan air mata, hati bersedih, dan beliau hanya mengatakan yang diridai Tuhannya (Sahih al-Bukhari 1303). Mengadu kepada Allah, berdoa, dan meminta dukungan berbeda dari memprotes Allah. Ujian berat bukan bukti bahwa Allah membenci Anda; kita tidak dapat memastikan sebab setiap musibah.

Bagaimana memulai?
Jaga salat sesuai kemampuan, berdoalah dengan tulus, dan bicaralah kepada orang tepercaya. Gunakan upaya yang tersedia: istirahat, pengobatan, dan bantuan ahli. Saat kehilangan, Anda dapat mengucapkan "Sesungguhnya kami milik Allah dan kepada-Nya kami kembali" (2:155–157). Mencatat nikmat atau langkah kecil yang bermanfaat adalah saran praktis, bukan ibadah khusus yang wajib.

Sabar bukan menerima kekerasan
Anda tidak wajib bertahan dalam kekerasan atau pelecehan, meninggalkan pengobatan, atau diam tentang hak Anda. Cari perlindungan dan bantuan; dalam bahaya segera hubungi layanan darurat setempat. Bila kesedihan berkepanjangan atau mengganggu kehidupan, mintalah bantuan ahli kesehatan mental. Ini panduan umum; persoalan agama pribadi perlu dikonsultasikan kepada ahli yang kompeten.`,
  },
  ur: {
    title: "آزمائش میں صبر", summary: "اسلام میں صبر کا مفہوم، غم کا سامنا اور سلامتی یا علاج کو نظر انداز کیے بغیر ثابت قدم رہنا۔",
    body: `صبر کیا ہے؟
صبر اللہ کی اطاعت پر ثابت قدم رہنا، گناہ سے بچنا اور آزمائش کا سامنا حرام قول یا عمل کے بغیر کرنا ہے۔ اس کا مطلب درد محسوس نہ کرنا یا جذبات دبانا نہیں۔ اللہ صبر اور نماز سے مدد لینے کی تعلیم دیتا ہے (2:153) اور صابرین کے لیے بڑا اجر بیان کرتا ہے (39:10)۔

کیا غم ایمان کے خلاف ہے؟
غم اور آنسو صبر کے منافی نہیں۔ اپنے بیٹے ابراہیم کی وفات پر نبی روئے اور فرمایا کہ آنکھ آنسو بہاتی ہے، دل غمگین ہوتا ہے اور ہم وہی کہتے ہیں جو ہمارے رب کو پسند ہو (صحیح البخاری 1303)۔ اللہ کے سامنے اپنا دکھ بیان کرنا، دعا اور مدد طلب کرنا اللہ پر اعتراض سے مختلف ہے۔ سخت آزمائش اس بات کی دلیل نہیں کہ اللہ آپ سے نفرت کرتا ہے؛ ہر مصیبت کا سبب یقینی طور پر نہیں بتایا جا سکتا۔

کیسے آغاز کروں؟
اپنی استطاعت کے مطابق نماز قائم رکھیں، خلوص سے دعا کریں اور کسی امین شخص سے بات کریں۔ مسئلے کے حل کے لیے آرام، علاج اور ماہر کی مدد جیسے اسباب اختیار کریں۔ کسی عزیز کے انتقال پر «إنا لله وإنا إليه راجعون» کہہ سکتے ہیں (2:155–157)۔ کوئی نعمت یا چھوٹا مفید قدم لکھنا عملی تجویز ہے، مخصوص واجب عبادت نہیں۔

صبر ظلم قبول کرنا نہیں
تشدد یا بدسلوکی میں رہنا، علاج چھوڑنا یا اپنے حق کے بارے میں خاموش رہنا لازم نہیں۔ تحفظ اور مدد طلب کریں؛ فوری خطرے میں مقامی ہنگامی خدمات سے رابطہ کریں۔ غم طویل ہو یا زندگی متاثر کرے تو ذہنی صحت کے ماہر سے مدد لیں۔ یہ عمومی رہنمائی ہے؛ ذاتی شرعی مسائل کسی اہل عالم سے پوچھیں۔`,
  },
};

const fasting: Record<Exclude<Locale, "ar">, Row> = {
  az: {
    title: "El-seyam w Ramadan", summary: "Daleel le awel Ramadan: wa2t el-seyam, el-moftirat, el-a3zar, w el-3ebada.",
    body: `El-seyam ya3ni eh w emta?
Seyam Ramadan rokn men arkan el-Islam, wagb 3ala el-Muslim el-balegh el-3aqel el-qader ma3 mora3at el-a3zar. El-seyam emsak 3an el-akl wel-shorb wel-gema3 men el-fagr el-sadeq le ghoroub el-shams ma3 el-neyya (2:183–187). Khod el-mawa3eed men masdar ma7alli mowthoo2; el-modon elli feeha nahar taweel geddan te7tag ershad ma7alli mokhtas.

El-so7oor wel-eftar
El-so7oor abl el-fagr feeh baraka (Sa7ee7 el-Bukhari 1923). Eftar 3and ghoroub el-shams, w men el-Sunna ta3geel el-eftar. Momken teftar 3ala tamr aw mayya. Enwi el-seyam; tafaseel tawqeet w tagdeed el-neyya feeha ekhtelaf fiqhi, es2al mo3allem mowthoo2.

Eh elli yefattar?
El-akl wel-shorb 3amdan, el-gema3 fe nahar Ramadan, ta3ammod el-qay2, w el-7ayd aw el-nefas. El-gema3 momken yelzamo kaffara moghallaza; es2al 3alem 3an el-7ala. Law akalt aw sherebt nesyanan, kammel seyamak (Sa7ee7 el-Bukhari 1933). El-sewak, tandif el-asnan men gheir bala3, wel-eghtesal mesh moftirat be nafsaha. El-7oqan, el-qatrat wel-bakhakhat leha tafaseel w ekhtelaf; matwa2afsh dawa me7tago, es2al tabib w 3alem.

Meen momken yeftar?
El-mareed wel-mosafer lehom rokhsa w qada2 ba3d keda (2:184–185). El-7a2ed wel-nofasa2 maysoomoosh w yeqdo el-ayyam. El-7amel wel-morde3 law fe khawf 3ala nafshom aw el-tefl yes2alo tabib; tafaseel el-qada2 wel-fedya feeha ekhtelaf. El-kebeer aw el-mareed marad mostamer elli maye2darsh yesoom yot3em meskeen 3an kol yom 7asab ershad mo2ahhal. El-fedya mesh badel ekhtiyari le ay 7ad qader yesoom.

El-seyam el-tatawwo3
Menno el-etnein wel-khamees, talat ayyam men kol shahr (w menha 13, 14, 15), 3arafa le gheir el-7agg, 3ashoura2 ma3 yom abl aw ba3do, w sett ayyam men Shawwal. Da tatawwo3 mesh fard. Mamnoo3 seyam yom el-3eid, w ayyam el-tashreeq leha a7kam khassa.

El-tarawee7 w Leilet el-Qadr
El-tarawee7 salah mosta7abba ba3d el-3esha; momken tesalli fe el-masged aw el-beit. Et7arra Leilet el-Qadr fe el-3ashr el-awakher; heya kheir men alf shahr (97:3). Men el-do3a2: "Allahomma ennak 3afoww to7ebb el-3afw fa3fo 3anni." Da daleel 3am, mesh fatwa le 7altak el-shakhseyya.`,
  },
  tr: {
    title: "Oruç ve Ramazan", summary: "İlk Ramazan için rehber: oruç vakitleri, orucu bozanlar, mazeretler ve ibadet.",
    body: `Oruç nedir, ne zaman tutulur?
Ramazan orucu İslam'ın bir şartıdır; mazeret hükümleri gözetilerek ergen, akıl sağlığı yerinde ve gücü yeten Müslümana farzdır. Niyetle gerçek fecrin doğuşundan güneşin batışına kadar yeme, içme ve cinsel ilişkiden uzak durulur (2:183–187). Güvenilir yerel takvimi kullanın; çok uzun gündüzlerin olduğu yerlerde uzman yerel rehberlik gerekir.

Sahur ve iftar
Fecrden önceki sahurda bereket vardır (Sahih-i Buhari 1923). Güneş batınca iftar edilir; iftarı geciktirmemek sünnettir. Hurma veya suyla açabilirsiniz. Oruç için niyet edin; niyetin zamanı ve yenilenmesi hakkında fıkhî farklılıkları güvenilir bir öğreticiye danışın.

Orucu neler bozar?
Bilerek yemek veya içmek, Ramazan gündüzünde cinsel ilişki, bilerek kusmak, âdet veya lohusalık kanaması. Cinsel ilişkide ağır kefaret gerekebilir; durumunuzu bir âlime danışın. Unutarak yiyip içen orucuna devam eder (Sahih-i Buhari 1933). Misvak, bir şey yutmadan diş temizliği ve yıkanmak kendi başına orucu bozmaz. İğne, damla ve inhalerlerin ayrıntılı ve ihtilaflı hükümleri vardır; gerekli ilacı bırakmayın, doktor ve âlime danışın.

Kimler oruç tutmayabilir?
Hasta ve yolcu ruhsattan yararlanıp sonra kaza eder (2:184–185). Âdet ve lohusalık hâlinde oruç tutulmaz, günler sonra kaza edilir. Hamile veya emziren kişi kendisi ya da bebeği için endişe ediyorsa doktora danışmalıdır; kaza ve fidye ayrıntılarında farklı görüşler vardır. Kalıcı hastalık veya yaşlılık nedeniyle oruç tutamayan, yetkin rehberlikle her gün için bir yoksulu doyurur. Fidye, oruca gücü yetenin serbestçe seçebileceği bir alternatif değildir.

Nafile oruçlar
Pazartesi ve perşembe; ayda üç gün (13, 14, 15 dâhil); hacda olmayan için Arefe; dokuzuncu günle birlikte tutulması tavsiye edilen Âşûrâ; Şevval'de altı gün. Bunlar farz değil, nafiledir. Bayram günlerinde oruç yasaktır; teşrik günlerinin özel hükümleri vardır.

Teravih ve Kadir Gecesi
Teravih yatsıdan sonra kılınan müstehap namazdır; camide veya evde kılınabilir. Kadir Gecesi son on gecede aranır; bin aydan hayırlıdır (97:3). Dualarından biri: "Allah'ım, Sen affedicisin, affetmeyi seversin; beni affet." Bu genel rehberdir, kişisel fetva değildir.`,
  },
  id: {
    title: "Puasa dan Ramadan", summary: "Panduan Ramadan pertama: waktu puasa, pembatal, keringanan, dan ibadah.",
    body: `Apa itu puasa dan kapan waktunya?
Puasa Ramadan adalah salah satu rukun Islam, wajib bagi Muslim yang balig, berakal, dan mampu dengan memperhatikan ketentuan uzur. Dengan niat, puasa menahan makan, minum, dan hubungan seksual dari fajar sejati hingga matahari terbenam (2:183–187). Gunakan jadwal lokal tepercaya; wilayah dengan siang sangat panjang memerlukan bimbingan ahli setempat.

Sahur dan berbuka
Sahur sebelum fajar mengandung berkah (Sahih al-Bukhari 1923). Berbuka saat matahari terbenam; menyegerakannya adalah Sunnah. Anda dapat berbuka dengan kurma atau air. Berniatlah berpuasa; rincian waktu dan pembaruan niat berbeda dalam fikih, maka tanyakan kepada pengajar tepercaya.

Apa yang membatalkan puasa?
Sengaja makan atau minum, hubungan seksual pada siang Ramadan, sengaja muntah, serta haid atau nifas. Hubungan seksual dapat mewajibkan kafarat berat; tanyakan keadaan Anda kepada ahli agama. Orang yang lupa lalu makan atau minum melanjutkan puasanya (Sahih al-Bukhari 1933). Siwak, membersihkan gigi tanpa menelan, dan mandi tidak membatalkan dengan sendirinya. Suntikan, tetes obat, dan inhaler memiliki rincian serta perbedaan pendapat; jangan hentikan obat yang diperlukan, konsultasikan kepada dokter dan ahli agama.

Siapa mendapat keringanan?
Orang sakit dan musafir mendapat keringanan, lalu mengqada di kemudian hari (2:184–185). Saat haid atau nifas tidak berpuasa dan hari-harinya diqada. Ibu hamil atau menyusui yang khawatir akan diri atau bayinya perlu berkonsultasi kepada dokter; rincian qada dan fidyah berbeda dalam fikih. Lansia atau penderita penyakit menetap yang tidak mampu berpuasa memberi makan orang miskin untuk setiap hari sesuai bimbingan ahli. Fidyah bukan alternatif pilihan bagi orang yang mampu berpuasa.

Puasa Sunnah
Senin dan Kamis; tiga hari setiap bulan (termasuk tanggal 13, 14, 15); Arafah bagi yang tidak berhaji; Asyura, yang dianjurkan disertai puasa tanggal sembilan; enam hari Syawal. Ini Sunnah, bukan wajib. Puasa pada hari raya dilarang; hari tasyrik memiliki ketentuan khusus.

Tarawih dan Lailatulqadar
Tarawih adalah salat yang dianjurkan setelah Isya, di masjid maupun di rumah. Carilah Lailatulqadar pada sepuluh malam terakhir; malam itu lebih baik daripada seribu bulan (97:3). Salah satu doanya: "Ya Allah, Engkau Maha Pemaaf dan menyukai maaf, maka maafkanlah aku." Ini panduan umum, bukan fatwa pribadi.`,
  },
  ur: {
    title: "روزہ اور رمضان", summary: "پہلے رمضان کی رہنمائی: روزے کے اوقات، روزہ توڑنے والی چیزیں، رخصتیں اور عبادت۔",
    body: `روزہ کیا ہے اور کب رکھا جاتا ہے؟
رمضان کا روزہ اسلام کا ایک رکن ہے؛ شرعی عذر کے احکام کو ملحوظ رکھتے ہوئے بالغ، عاقل اور قادر مسلمان پر فرض ہے۔ نیت کے ساتھ صبحِ صادق سے غروبِ آفتاب تک کھانے، پینے اور ازدواجی تعلق سے رکنا روزہ ہے (2:183–187)۔ معتبر مقامی اوقات استعمال کریں؛ بہت طویل دن والے علاقوں میں مقامی اہل علم کی رہنمائی ضروری ہے۔

سحری اور افطار
فجر سے پہلے سحری میں برکت ہے (صحیح البخاری 1923)۔ سورج غروب ہونے پر افطار کریں؛ افطار میں جلدی کرنا سنت ہے۔ کھجور یا پانی سے افطار کر سکتے ہیں۔ روزے کی نیت کریں؛ نیت کے وقت اور تجدید کی تفصیل میں فقہی اختلاف ہے، معتبر استاد سے پوچھیں۔

روزہ کن چیزوں سے ٹوٹتا ہے؟
جان بوجھ کر کھانا یا پینا، رمضان کے دن میں ازدواجی تعلق، جان بوجھ کر قے کرنا، حیض یا نفاس۔ ازدواجی تعلق پر سخت کفارہ لازم ہو سکتا ہے؛ اپنی حالت اہل عالم سے پوچھیں۔ بھول کر کھانے یا پینے والا روزہ جاری رکھے (صحیح البخاری 1933)۔ مسواک، کچھ نگلے بغیر دانت صاف کرنا اور غسل بذاتِ خود روزہ نہیں توڑتے۔ انجکشن، قطرے اور انہیلر کے تفصیلی اور اختلافی احکام ہیں؛ ضروری دوا بند نہ کریں، ڈاکٹر اور عالم سے مشورہ کریں۔

کسے رخصت ہے؟
بیمار اور مسافر رخصت لے کر بعد میں قضا کرتے ہیں (2:184–185)۔ حیض یا نفاس میں روزہ نہیں رکھا جاتا، بعد میں دنوں کی قضا ہوتی ہے۔ حاملہ یا دودھ پلانے والی کو اپنے یا بچے کے نقصان کا اندیشہ ہو تو ڈاکٹر سے مشورہ کرے؛ قضا اور فدیے کی تفصیل میں اختلاف ہے۔ مستقل بیماری یا بڑھاپے کے باعث روزہ نہ رکھ سکنے والا اہل علم کی رہنمائی کے مطابق ہر دن ایک مسکین کو کھانا کھلاتا ہے۔ قادر شخص کے لیے فدیہ روزے کا اختیاری بدل نہیں۔

نفلی روزے
پیر اور جمعرات؛ ہر مہینے تین دن (جن میں 13، 14، 15 شامل ہیں)؛ غیر حاجی کے لیے عرفہ؛ عاشورا، جس کے ساتھ نو محرم کا روزہ مستحب ہے؛ شوال کے چھ دن۔ یہ نفل ہیں، فرض نہیں۔ عید کے دن روزہ ممنوع ہے؛ ایامِ تشریق کے خاص احکام ہیں۔

تراویح اور شبِ قدر
تراویح عشا کے بعد مستحب نماز ہے، مسجد یا گھر میں پڑھی جا سکتی ہے۔ آخری دس راتوں میں شبِ قدر تلاش کریں؛ وہ ہزار مہینوں سے بہتر ہے (97:3)۔ اس کی دعاؤں میں ہے: «اللهم إنك عفو تحب العفو فاعف عني»۔ یہ عمومی رہنمائی ہے، ذاتی فتویٰ نہیں۔`,
  },
};

const trust: TranslationTrust = { translator: "", reviewer: "", reviewedAt: "", certainty: "informational", sources: 0 };

export const PATIENCE_FASTING_TRANSLATIONS = [
  ...Object.entries(patience).map(([locale, row]) => ({ slug: "patience", locale, ...row, trust: { ...trust }, reviewNote: pending[locale as Locale] })),
  ...Object.entries(fasting).map(([locale, row]) => ({ slug: "fasting", locale, ...row, trust: { ...trust }, reviewNote: pending[locale as Locale] })),
];