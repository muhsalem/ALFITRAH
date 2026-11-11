import type { TranslationTrust } from "./page-translations";

type Locale = "az" | "tr" | "id" | "ur";
type Slug = "quran-first-time" | "tell-family" | "objections";
type Row = { title: string; summary: string; body: string };

const REVIEW_PENDING: Record<Locale, string> = {
  az: "هذه الترجمة أُعدّت بمساعدة الذكاء الاصطناعي؛ لم يراجعها بعد مترجم بشري ولا عالم مؤهل. المراجع للرجوع إليها، وليست شهادة بمراجعة الترجمة.",
  tr: "Bu çeviri yapay zekâ yardımıyla hazırlanmıştır; henüz bir insan çevirmen veya yetkin din âlimi tarafından incelenmemiştir. Kaynakların gösterilmesi çevirinin onaylandığı anlamına gelmez.",
  id: "Terjemahan ini disusun dengan bantuan AI dan belum ditinjau oleh penerjemah manusia atau ahli agama yang kompeten. Pencantuman rujukan bukan pengesahan terjemahan.",
  ur: "یہ ترجمہ مصنوعی ذہانت کی مدد سے تیار ہوا ہے؛ ابھی کسی انسانی مترجم یا اہل عالم نے اس کا جائزہ نہیں لیا۔ مآخذ کا ذکر ترجمے کی توثیق نہیں ہے۔",
};

const DATA: Record<Locale, Record<Slug, Row>> = {
  az: {
    "quran-first-time": {
      title: "El-Qur'an le awel marra",
      summary: "Bedaya hadya le fahm el-Qur'an, ekhtiyar targamet ma3aneeh, w qera2et el-ayat fe siya2ha.",
      body: `Tebda2 men fein?
El-Qur'an mesh metratab 7asab tareekh nozoolo. Momken tebda2 bel-Fati7a (1), ba3dein Yousof (12), Maryam (19), el-Ra7man (55), w sowar goz2 3Amma (78–114). Da eqtera7 lel-qera2a, mesh tarteeb deeni lazem. El-Fati7a feha do3a2 lel-hedaya, w Yousof feha qessa 3an el-sabr wel-3afw.

Ekhtiyar el-targama
El-targama shar7 le ma3ani el-nass el-3arabi, mesh el-Qur'an nafs el-nass. Ekhtar targama ma3roofa, esm motargemha wad7, w feeha 7awashi. Law aya 7ayyaretak, qaren ben targamtein w erga3 le tafseer mowthoo2, zay Tafseer el-Tabari, ma3 mosa3adet mo3allem mo2ahhal.

El-siya2 abl el-7okm
E2ra el-ayat elli abl w ba3d el-aya. Et2akked men sababet el-nozool law fe riwaya sabta, w farra2 ben wasf 7adatha w amr aw 7okm. Mesh kol aya 3an el-qetal tetfaham barra siya2ha. Ekteb so2alak bedee2a badal ma te7kom men gomla wa7daha.

Qera2a mostamerra
Khassas wa2t monaseb kol yom, w khod mala7azat 3an elli fhemt w elli me7tag so2al. El-Qur'an beyed3o lel-tadabbor (38:29); es2al ahl el-3elm lamma mate3rafsh (16:43). El-noss hena ershad lel-qera2a, mesh fatwa shakhseyya.`,
    },
    "tell-family": {
      title: "Ezay a2ool le ahli enni aslamt?",
      summary: "Kalam hadi ma3 el-osra, ma3 e7teram el-waldein w ta2deem el-salama law fe khatar.",
      body: `Ekhtar el-wa2t bel-7ekma
Dokhoolak el-Islam mesh me7tag e3lan 3ala el-social media. El-kalam ma3 el-osra yet7added 7asab zorofak wel-salama. Law fe khatar 7aqiqi, matesta3gelsh el-e3lan, w es2al 3alem mo2ahhal 3an 7altak men gheir ma te3arred nafsak lel-aza.

El-berr wel-e7teram
El-Qur'an beyewassi be so7bet el-waldein bel-ma3roof 7atta law ekhtalafo ma3ak fe el-deen (31:14–15). Khalli sod2ak w ra7metak w mosa3adtak wad7een. E7teram el-waldein mesh ma3nah ta3a fe elli yekhalef 3ebadet Allah.

Momken te2ool eh?
"Ana kont badawwar 3ala egabat, w ekhtart el-Islam ba3d tafkeer. 7obbi leekom matghayyarsh. Mesh batlob menkom tettafe2o ma3aya delwa2ti, bas nefsi nesma3 ba3d be hodo2." Eddi lehom forsa yes2alo, w mat7awwelsh awel kalam le monazara aw hagoom 3ala deenhom.

Law fe rafd aw tahdeed
Ba3d el-osar te7tag wa2t. Law el-tawasol amen, 7afez 3ala el-sela men gheir tagree7. Law fe tahdeed bel-3onf aw el-tard, eb7ath 3an makan amen w mosa3ada ma7alleyya mowthoo2a; law el-khatar fawri, ettesel bel-taware2 fe baladak. El-morafe2 mesh badel le gehat el-7emaya, wel-a7kam el-khassa te7tag 3alem mo2ahhal.`,
    },
    objections: {
      title: "El-as2ela wel-e3teradat 3an el-Islam",
      summary: "Tarteeb lel-as2ela 3an el-iman wel-nosoos wel-mogtama3, ma3 el-erga3 lel-masader.",
      body: `Allah wel-iman
Hal Allah mawgood? Leih fe alam w sharr? Ezay el-ekhtiyar yetgama3 ma3 el-qadar? W leih el-3ebada? 7added so2alak el-awwal. El-Islam beyed3o lel-tafakkor; el-do3a2 wel-3ebada le masla7et el-3abd, mesh 3ashan Allah me7taglo (35:15).

El-Qur'an wel-Sunna
Law so2alak 3an el-3elm wel-Qur'an, farra2 ben ma3na el-aya w tafseer 7adith aw nazareyya momken tetghayyar. Law 3an el-7adeeth, eb7ath 3an el-isnad, el-matn, w 7okm ahl el-7adeeth; mesh kol manshoor mansoob lel-Nabi sa7ee7. El-Bukhari w Muslim marage3 lel-Sunna, mesh badel 3an fahm el-siya2.

El-sharee3a wel-mogtama3
As2elet el-mar2a, el-jihad, el-ro2, w el-redda me7taga tafaseel nassiyya w tareekhiyya w fiqheyya. Farra2 ben el-nass, el-egtehad, el-3orf, w tasarrof el-afrad wel-dowal. El-khelaf el-fiqhi yetzakar besed2; mesh kol mas2ala leha egaba wa7da mottafa2 3aleha. El-7odood wel-7arb mesh solta le ay fard.

El-7ewar ma3 el-adyan
Qaren el-mo3taqadat men masaderha w men gheir so5reyya. El-Qur'an beyed3o lel-7ekma wel-maw3eza el-7asana (16:125). El-so2al mesh 3eib, w mafish ekrah fe el-deen (2:256). Di khareeta lel-as2ela, mesh radd tafseeli 3ala kol shobha wala fatwa; es2al motakhasses 3an el-mas2ala el-mo7addada.`,
    },
  },
  tr: {
    "quran-first-time": {
      title: "Kur'an'ı ilk kez okumak",
      summary: "Okumaya başlamak, bir meal seçmek ve ayetleri bağlamında anlamak için sakin bir rehber.",
      body: `Nereden başlamalı?
Kur'an sureleri vahyin geliş tarihine göre sıralanmaz. Fâtiha (1), Yûsuf (12), Meryem (19), Rahmân (55) ve son cüzdeki sureler (78–114) ile başlayabilirsiniz. Bu bir okuma önerisidir, zorunlu dinî sıra değildir. Fâtiha hidayet duasını, Yûsuf suresi sabır ve bağışlama üzerine bir kıssayı içerir.

Meal seçimi
Meal, Arapça metnin anlamlarının yorumlanarak aktarılmasıdır; Kur'an'ın özgün metniyle aynı değildir. Çevirmeni belli, açıklamalar içeren güvenilir bir meal seçin. Anlamakta zorlandığınız ayette iki meali karşılaştırın ve yetkin bir öğreticinin yardımıyla başlangıç düzeyine uygun bir tefsire başvurun. Taberî gibi kapsamlı tefsirler dil, rivayet ve yorum farklılıkları konusunda ek bilgi gerektirebilir.

Hüküm vermeden önce bağlam
Ayetin öncesini ve sonrasını okuyun. Varsa güvenilir nüzul sebebi rivayetlerini inceleyin. Tarihî bir olayın anlatımıyla emir ve hukukî hükmü birbirinden ayırın. Savaşla ilgili ayetleri bağlamından koparmayın. Tek cümleden sonuca varmak yerine sorunuzu açıkça yazın.

Sürdürülebilir okuma
Her gün size uygun bir zaman ayırın; anladıklarınızı ve sorularınızı not edin. Kur'an düşünerek okumaya davet eder (38:29); bilmediğinizde bilgi sahiplerine sorun (16:43). Bu metin okuma rehberidir, kişisel bir fetva değildir.`,
    },
    "tell-family": {
      title: "Müslüman olduğumu aileme nasıl söylerim?",
      summary: "Aileye saygı, sakin iletişim ve tehlike durumunda güvenliği önceleyen bir yaklaşım.",
      body: `Zamanı dikkatle seçin
İslam'a girmek sosyal medyada duyuru yapmayı gerektirmez. Ailenizle konuşmanın zamanı şartlarınıza ve güvenliğinize bağlıdır. Gerçek bir tehlike varsa açıklamada acele etmeyin; kendinizi riske atmadan durumunuzu yetkin bir din âlimine danışın.

Anne babaya iyi davranmak
Kur'an, din konusunda anlaşmasanız bile anne babanızla iyi geçinmenizi öğütler (31:14–15). Dürüstlüğünüz, şefkatiniz ve yardımınız görünür olsun. Anne babaya saygı, Allah'a ortak koşma yönündeki bir emre itaat anlamına gelmez.

Konuşmaya nasıl başlayabilirsiniz?
"Uzun süredir sorularıma cevap arıyordum. Düşünerek İslam'ı seçtim. Size olan sevgim değişmedi. Hemen aynı fikirde olmanızı istemiyorum; birbirimizi sakin biçimde dinleyebilmek istiyorum." Sorularına zaman tanıyın. İlk konuşmayı tartışmaya veya onların inancına saldırıya çevirmeyin.

Reddedilme veya tehdit durumunda
Bazı ailelerin zamana ihtiyacı vardır. İletişim güvenliyse ilişkiyi kırıcı olmadan sürdürün. Şiddet veya evden çıkarılma tehdidi varsa güvenli bir yer ve güvenilir yerel destek arayın. Acil tehlikede ülkenizin acil yardım hizmetine başvurun. Bir rehber, koruma hizmetlerinin yerini tutmaz; kişisel dinî hükümler için yetkin bir âlime danışın.`,
    },
    objections: {
      title: "İslam hakkında sorular ve itirazlar",
      summary: "İnanç, dinî metinler ve toplumla ilgili soruları kaynaklarıyla incelemek için bir çerçeve.",
      body: `Allah ve inanç
Allah var mı? Acı ve kötülük neden var? İrade ve kader nasıl ilişkilidir? İbadet neden gereklidir? Önce sorunuzu belirginleştirin. İslam düşünmeye davet eder; ibadet kulun yararınadır, Allah'ın ona ihtiyacı yoktur (35:15).

Kur'an ve sünnet
Bilim ve Kur'an konusunda ayetin anlamıyla değişebilen çağdaş yorum veya bilimsel teoriyi ayırın. Hadis konusunda isnadı, metni ve hadis âlimlerinin değerlendirmesini araştırın; Peygamber'e atfedilen her paylaşım sahih değildir. Buhârî ve Müslim sünnet kaynaklarıdır, bağlamı anlamanın yerine geçmezler.

Hukuk ve toplum
Kadın, cihad, kölelik tarihi ve dinden dönme hakkındaki sorular metinsel, tarihî ve fıkhî ayrıntı gerektirir. Vahiy, yorum, örf ve kişilerin veya devletlerin uygulamasını ayırın. Meşru fıkhî görüş ayrılıklarını dürüstçe belirtin; her meselede tek bir ortak hüküm yoktur. Bu sayfa, kendi başınıza ceza uygulamak, tehdit etmek veya şiddete başvurmak için gerekçe değildir.

Dinler arası diyalog
İnançları kendi kaynakları üzerinden ve alay etmeden karşılaştırın. Kur'an hikmet ve güzel öğütle davet eder (16:125). Soru sormak ayıp değildir; dinde zorlama yoktur (2:256). Bu sayfa sorular için bir haritadır, her itiraza ayrıntılı cevap veya fetva değildir. Belirli sorunuz için ilgili uzmana başvurun.`,
    },
  },
  id: {
    "quran-first-time": {
      title: "Membaca Al-Qur'an untuk pertama kali",
      summary: "Panduan tenang untuk mulai membaca, memilih terjemahan makna, dan memahami konteks ayat.",
      body: `Mulai dari mana?
Susunan surah Al-Qur'an tidak mengikuti urutan waktu turunnya wahyu. Anda dapat mulai dengan Al-Fatihah (1), Yusuf (12), Maryam (19), Ar-Rahman (55), dan surah dalam juz terakhir (78–114). Ini saran membaca, bukan urutan keagamaan yang wajib. Al-Fatihah memuat doa memohon petunjuk; Yusuf memuat kisah kesabaran dan pengampunan.

Memilih terjemahan
Terjemahan merupakan penjelasan makna teks Arab, bukan teks asli Al-Qur'an itu sendiri. Pilih terjemahan tepercaya dengan nama penerjemah yang jelas dan catatan penjelas. Bila suatu ayat membingungkan, bandingkan dua terjemahan dan rujuk tafsir yang sesuai bagi pemula dengan bantuan pengajar yang kompeten. Tafsir panjang seperti ath-Tabari dapat memerlukan pengetahuan bahasa, riwayat, dan perbedaan penafsiran.

Konteks sebelum kesimpulan
Baca ayat sebelum dan sesudahnya. Periksa riwayat sebab turunnya ayat bila ada riwayat yang dapat dipercaya. Bedakan uraian peristiwa dari perintah atau ketentuan hukum. Jangan lepaskan ayat tentang peperangan dari konteksnya. Catat pertanyaan secara spesifik alih-alih menyimpulkan dari satu kalimat.

Membaca secara berkelanjutan
Sisihkan waktu yang sesuai setiap hari; catat pemahaman dan pertanyaan Anda. Al-Qur'an mengajak pembacanya merenungkan ayat (38:29); tanyakan kepada orang berilmu jika tidak tahu (16:43). Ini panduan membaca, bukan fatwa untuk keadaan pribadi.`,
    },
    "tell-family": {
      title: "Bagaimana memberi tahu keluarga bahwa saya masuk Islam?",
      summary: "Percakapan yang tenang, menghormati orang tua, dan mengutamakan keselamatan bila ada bahaya.",
      body: `Pilih waktu dengan bijak
Masuk Islam tidak memerlukan pengumuman di media sosial. Waktu berbicara dengan keluarga bergantung pada keadaan dan keselamatan Anda. Jika ada bahaya nyata, jangan terburu-buru mengungkapkannya; mintalah nasihat ahli agama yang kompeten tanpa membahayakan diri.

Berbuat baik kepada orang tua
Al-Qur'an mengajarkan pergaulan yang baik dengan orang tua meskipun berbeda keyakinan (31:14–15). Tunjukkan kejujuran, kasih sayang, dan bantuan Anda. Menghormati orang tua tidak berarti menaati perintah untuk mempersekutukan Allah.

Apa yang bisa dikatakan?
"Saya sudah lama mencari jawaban dan memilih Islam setelah berpikir. Kasih sayang saya kepada kalian tidak berubah. Saya tidak meminta kalian langsung setuju, tetapi ingin kita saling mendengarkan dengan tenang." Beri mereka waktu untuk bertanya. Jangan mengubah percakapan pertama menjadi debat atau serangan terhadap keyakinan mereka.

Jika ada penolakan atau ancaman
Sebagian keluarga membutuhkan waktu. Bila komunikasi aman, pertahankan hubungan tanpa saling melukai. Jika ada ancaman kekerasan atau pengusiran, carilah tempat aman dan bantuan lokal tepercaya. Dalam bahaya segera, hubungi layanan darurat di negara Anda. Pendamping bukan pengganti layanan perlindungan; ketentuan agama untuk keadaan pribadi perlu dikonsultasikan kepada ahli yang kompeten.`,
    },
    objections: {
      title: "Pertanyaan dan keberatan tentang Islam",
      summary: "Kerangka untuk menelaah pertanyaan tentang iman, sumber agama, dan masyarakat dengan rujukan.",
      body: `Allah dan iman
Apakah Allah ada? Mengapa ada penderitaan dan kejahatan? Bagaimana hubungan pilihan manusia dan takdir? Mengapa beribadah? Tentukan dahulu pertanyaan Anda. Islam mengajak berpikir; ibadah bermanfaat bagi hamba, bukan karena Allah membutuhkannya (35:15).

Al-Qur'an dan Sunnah
Dalam pembahasan sains dan Al-Qur'an, bedakan makna ayat dari penafsiran modern atau teori ilmiah yang dapat berubah. Tentang hadis, periksa sanad, matan, dan penilaian ahli hadis; tidak setiap unggahan yang dinisbatkan kepada Nabi itu sahih. Bukhari dan Muslim adalah sumber Sunnah, bukan pengganti pemahaman konteks.

Hukum dan masyarakat
Pertanyaan tentang perempuan, jihad, sejarah perbudakan, dan keluar dari agama memerlukan rincian teks, sejarah, dan fikih. Bedakan wahyu, ijtihad, adat, serta tindakan individu dan negara. Sampaikan perbedaan pendapat fikih yang diakui dengan jujur; tidak setiap persoalan memiliki satu jawaban yang disepakati. Halaman ini bukan pembenaran untuk menjatuhkan hukuman, mengancam, atau melakukan kekerasan atas inisiatif sendiri.

Dialog antaragama
Bandingkan keyakinan melalui sumbernya sendiri tanpa ejekan. Al-Qur'an menyeru dengan hikmah dan nasihat yang baik (16:125). Bertanya bukan aib; tidak ada paksaan dalam agama (2:256). Ini peta pertanyaan, bukan jawaban terperinci atas setiap keberatan atau fatwa. Mintalah bantuan pakar untuk persoalan tertentu.`,
    },
  },
  ur: {
    "quran-first-time": {
      title: "پہلی بار قرآن پڑھنا",
      summary: "قرآن کا مطالعہ شروع کرنے، ترجمۂ معانی منتخب کرنے اور آیات کا سیاق سمجھنے کے لیے رہنمائی۔",
      body: `کہاں سے شروع کریں؟
قرآن کی سورتیں نزول کی زمانی ترتیب میں نہیں ہیں۔ آپ فاتحہ (1)، یوسف (12)، مریم (19)، الرحمن (55) اور آخری پارے کی سورتوں (78–114) سے شروع کر سکتے ہیں۔ یہ مطالعے کی تجویز ہے، کوئی لازمی دینی ترتیب نہیں۔ فاتحہ میں ہدایت کی دعا ہے اور یوسف میں صبر اور معافی کا واقعہ ہے۔

ترجمے کا انتخاب
ترجمہ عربی متن کے معانی کی توضیح ہے، خود قرآن کا اصل متن نہیں۔ معتبر ترجمہ منتخب کریں جس کے مترجم کا نام واضح ہو اور توضیحی حواشی ہوں۔ کوئی آیت مشکل لگے تو دو ترجموں کا موازنہ کریں اور اہل استاد کی مدد سے ابتدائی مطالعے کے لیے موزوں تفسیر سے رجوع کریں۔ تفسیر طبری جیسی مفصل کتابوں کے لیے زبان، روایات اور تفسیری اختلافات کی مزید واقفیت درکار ہو سکتی ہے۔

نتیجہ نکالنے سے پہلے سیاق
آیت سے پہلے اور بعد کی آیات بھی پڑھیں۔ سببِ نزول کی معتبر روایت موجود ہو تو اسے دیکھیں۔ تاریخی واقعے کے بیان اور حکم میں فرق کریں۔ جنگ سے متعلق آیات کو سیاق سے الگ نہ کریں۔ ایک جملے سے فیصلہ کرنے کے بجائے اپنا سوال واضح طور پر لکھیں۔

مسلسل مطالعہ
ہر روز مناسب وقت مقرر کریں اور اپنی سمجھ اور سوالات نوٹ کریں۔ قرآن تدبر کی دعوت دیتا ہے (38:29)؛ نہ جاننے پر اہل علم سے پوچھیں (16:43)۔ یہ مطالعے کی رہنمائی ہے، آپ کی ذاتی حالت کے لیے فتویٰ نہیں۔`,
    },
    "tell-family": {
      title: "گھر والوں کو اپنے مسلمان ہونے کا کیسے بتاؤں؟",
      summary: "پُرسکون گفتگو، والدین کا احترام اور خطرے کی صورت میں سلامتی کو مقدم رکھنے کی رہنمائی۔",
      body: `وقت حکمت سے منتخب کریں
اسلام قبول کرنے کے لیے سوشل میڈیا پر اعلان ضروری نہیں۔ گھر والوں سے گفتگو کا وقت آپ کے حالات اور سلامتی پر منحصر ہے۔ حقیقی خطرہ ہو تو بتانے میں جلدی نہ کریں؛ خود کو خطرے میں ڈالے بغیر اپنی صورت حال کسی اہل عالم سے پوچھیں۔

والدین کے ساتھ حسنِ سلوک
قرآن عقیدے کے اختلاف کے باوجود والدین کے ساتھ اچھے برتاؤ کی تعلیم دیتا ہے (31:14–15)۔ اپنی سچائی، شفقت اور تعاون ظاہر کریں۔ والدین کا احترام شرک کے حکم کی اطاعت کا نام نہیں۔

کیا کہہ سکتے ہیں؟
"میں کافی عرصے سے جواب تلاش کر رہا تھا اور غور کے بعد اسلام منتخب کیا ہے۔ آپ سے میری محبت نہیں بدلی۔ میں فوری اتفاق نہیں چاہتا، بلکہ چاہتا ہوں کہ ہم سکون سے ایک دوسرے کی بات سنیں۔" انہیں سوال کرنے کا وقت دیں۔ پہلی گفتگو کو مناظرے یا ان کے عقیدے پر حملے میں نہ بدلیں۔

انکار یا دھمکی کی صورت میں
بعض گھرانوں کو وقت چاہیے ہوتا ہے۔ رابطہ محفوظ ہو تو دل آزاری کے بغیر تعلق قائم رکھیں۔ تشدد یا گھر سے نکالنے کی دھمکی ہو تو محفوظ جگہ اور معتبر مقامی مدد تلاش کریں۔ فوری خطرے میں اپنے ملک کی ہنگامی خدمات سے رابطہ کریں۔ ساتھ دینے والا شخص حفاظتی اداروں کا متبادل نہیں؛ ذاتی شرعی احکام کے لیے اہل عالم سے رجوع کریں۔`,
    },
    objections: {
      title: "اسلام کے بارے میں سوالات اور اعتراضات",
      summary: "ایمان، دینی متون اور معاشرے کے سوالات کو مآخذ کے ساتھ سمجھنے کا خاکہ۔",
      body: `اللہ اور ایمان
کیا اللہ موجود ہے؟ دکھ اور برائی کیوں ہیں؟ انسان کے اختیار اور تقدیر کا تعلق کیا ہے؟ عبادت کیوں؟ پہلے اپنا سوال واضح کریں۔ اسلام غور و فکر کی دعوت دیتا ہے؛ عبادت بندے کے فائدے کے لیے ہے، اللہ اس کا محتاج نہیں (35:15)۔

قرآن اور سنت
سائنس اور قرآن کی بحث میں آیت کے معنی، جدید تعبیر اور بدل سکنے والے سائنسی نظریے کو الگ رکھیں۔ حدیث میں سند، متن اور محدثین کی تحقیق دیکھیں؛ نبی سے منسوب ہر پوسٹ صحیح نہیں ہوتی۔ بخاری اور مسلم سنت کے مآخذ ہیں، سیاق سمجھنے کا بدل نہیں۔

شریعت اور معاشرہ
عورت، جہاد، غلامی کی تاریخ اور ارتداد کے سوالات میں نصوص، تاریخ اور فقہ کی تفصیل ضروری ہے۔ وحی، اجتہاد، عرف اور افراد یا ریاستوں کے عمل میں فرق کریں۔ معتبر فقہی اختلاف دیانت سے بیان کریں؛ ہر مسئلے میں ایک متفقہ جواب نہیں۔ یہ صفحہ اپنی طرف سے سزا دینے، دھمکی دینے یا تشدد کرنے کا جواز نہیں۔

مذاہب کے درمیان گفتگو
عقائد کا موازنہ ان کے اپنے مآخذ سے کریں، تمسخر سے نہیں۔ قرآن حکمت اور اچھی نصیحت کی دعوت دیتا ہے (16:125)۔ سوال کرنا عیب نہیں؛ دین میں جبر نہیں (2:256)۔ یہ سوالات کا نقشہ ہے، ہر اعتراض کا تفصیلی جواب یا فتویٰ نہیں۔ مخصوص مسئلے کے لیے متعلقہ ماہر سے رجوع کریں۔`,
    },
  },
};

export const DAWAH_PAGE_TRANSLATIONS = Object.entries(DATA).flatMap(([locale, pages]) =>
  Object.entries(pages).map(([slug, text]) => ({
    slug, locale, ...text,
    reviewNote: REVIEW_PENDING[locale as Locale],
    trust: { translator: "", reviewer: "", reviewedAt: "", certainty: "informational", sources: 0 } satisfies TranslationTrust,
  })),
);