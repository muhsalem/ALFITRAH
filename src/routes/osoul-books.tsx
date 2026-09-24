import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ExternalLink, BookOpen, Search, GraduationCap, Sparkles, Layers } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";

type Level = "beginner" | "intermediate" | "advanced";
type Book = {
  id: string;
  title: string;
  publisher: string;
  pages: number;
  language: string;
  level: Level;
  category: string;
  desc: string;
  cover: string;
  url: string;
};

const COVER = "https://osoulstore.com/sites/default/files/books-cover/";

const BOOKS: Book[] = [
  // Beginner — للمسلم الجديد
  {
    id: "wajeez-ar",
    title: "الوجيز: تعليم صفّي للمسلم الجديد",
    publisher: "مركز أصول",
    pages: 124,
    language: "العربية",
    level: "beginner",
    category: "المسلم الجديد",
    desc: "تعريف المسلم الجديد بضروريات دين الإسلام العلمية والعملية بشرح موجز ميسّر وأسلوب تفاعليّ. المرحلة الأولى من سلسلة مناهج مركز أصول.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D8%A7%D9%84%D9%88%D8%AC%D9%8A%D8%B2%20%D8%B9%D8%B1%D8%A8%D9%8A%20%D8%A8%D8%B9%D8%AF%20%D8%A7%D9%84%D8%AA%D8%B9%D8%AF%D9%8A%D9%84%20.jpg`,
    url: "https://osoulstore.com/ar/book/ar/al_wajeez_a_classroom",
  },
  {
    id: "wajeez-en",
    title: "Al-Wajeez: A Classroom Curriculum for New Muslims",
    publisher: "Osoul Center",
    pages: 124,
    language: "الإنجليزية",
    level: "beginner",
    category: "المسلم الجديد",
    desc: "النسخة الإنجليزية من كتاب الوجيز — منهج تعليم صفّي للمسلم الجديد بأسلوب تفاعليّ ميسّر.",
    cover: `${COVER}%D9%88%D8%A7%D9%84%D9%88%D8%AC%D9%8A%D8%B2%20%D8%B9%D9%84%D8%A7%D9%81%20%D8%A7%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A.jpg`,
    url: "https://osoulstore.com/ar/book-list/english/al_wajeez_a_classroom_curriculum_for_new_muslims",
  },
  {
    id: "wajeez-pt",
    title: "Al-Wajeez — Português",
    publisher: "Osoul Center",
    pages: 124,
    language: "البرتغالية",
    level: "beginner",
    category: "المسلم الجديد",
    desc: "النسخة البرتغالية من كتاب الوجيز التعليمي للمسلم الجديد.",
    cover: `${COVER}wajeez%20prot.jpg`,
    url: "https://osoulstore.com/ar/book-list/portuguese/al_wajeez_a_classroom_curriculum_for_new_muslims",
  },
  {
    id: "wajeez-mal",
    title: "الوجيز — الماليالم (المليبارية)",
    publisher: "مركز أصول",
    pages: 124,
    language: "المليبارية",
    level: "beginner",
    category: "المسلم الجديد",
    desc: "النسخة الماليالمية من كتاب الوجيز للمسلم الجديد.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%88%D8%AC%D9%8A%D8%B2%20%D9%85%D9%84%D9%8A%D8%A7%D9%84%D9%85.png`,
    url: "https://osoulstore.com/ar/book/mal/wajeez_classroom",
  },
  {
    id: "hadiths-new-muslim",
    title: "الأحاديث الكلّيّة للمسلم الجديد (المقرّر التعليميّ)",
    publisher: "مركز أصول",
    pages: 161,
    language: "العربية",
    level: "beginner",
    category: "الحديث",
    desc: "150 حديثًا كليًّا من أحاديث النبيّ ﷺ تتناول أهمّ الموضوعات في حياة المسلم — مقرّر تمهيديّ للمسلم الجديد.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D8%A7%D9%84%D9%85%D9%82%D8%B1%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%20.png`,
    url: "https://osoulstore.com/ar/book/ar/hadiths_curriculum",
  },
  {
    id: "how-to-pray-pa",
    title: "كيف أصلّي — البشتو",
    publisher: "مركز أصول",
    pages: 50,
    language: "البشتوية",
    level: "beginner",
    category: "الصلاة",
    desc: "شرح مصوّر لكيفيّة الصلاة مع وقفاتٍ مع هذه الشعيرة العظيمة.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%83%D9%8A%D9%81%20%D8%A7%D8%B5%D9%84%D9%89%20%D8%A8%D8%B4%D8%AA%D9%88.png`,
    url: "https://osoulstore.com/ar/book/pa/how_to_pray",
  },
  {
    id: "how-to-pray-ben",
    title: "كيف أصلّي — البنغالية",
    publisher: "مركز أصول",
    pages: 50,
    language: "البنغالية",
    level: "beginner",
    category: "الصلاة",
    desc: "شرح مصوّر لكيفيّة الصلاة، وأحكام الخشوع، وصلاة المريض والمسافر، مع أسئلة تقويميّة.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%83%D9%8A%D9%81%20%D8%A7%D8%B5%D9%84%D9%89%20%D8%A8%D9%86%D8%BA%D8%A7%D9%84%D9%8A%20.png`,
    url: "https://osoulstore.com/ar/book/ben/how_to_pray",
  },
  {
    id: "how-to-pray-mal",
    title: "كيف أصلّي — الماليالم",
    publisher: "مركز أصول",
    pages: 50,
    language: "المليبارية",
    level: "beginner",
    category: "الصلاة",
    desc: "شرح مصوّر لكيفيّة الصلاة بأسلوب سهل، مع أحكام الخشوع وصلاة المريض والمسافر.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%83%D9%8A%D9%81%20%D8%A7%D8%B5%D9%84%D9%89%20%D9%85%D9%84%D9%8A%D8%A7%D9%84%D9%85.png`,
    url: "https://osoulstore.com/ar/book/mal/how_to_pray",
  },
  {
    id: "first-day-mal",
    title: "يومي الأوّل في الإسلام — الماليالم",
    publisher: "مركز أصول",
    pages: 50,
    language: "المليبارية",
    level: "beginner",
    category: "المسلم الجديد",
    desc: "شرح مبسّط للأصول الثلاثة التي يجب على المسلم الجديد معرفتها: مَن ربُّك؟ ما دينك؟ مَن نبيُّك؟",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%8A%D9%88%D9%85%D9%8A%20%D9%85%D8%A7%D9%84%D9%8A%D8%A7%D9%84%D9%85.png`,
    url: "https://osoulstore.com/ar/book/mal/my_first_day_in_islam",
  },

  // Intermediate — سلسلة الأحاديث الكلّيّة
  {
    id: "hadiths-1",
    title: "الأحاديث الكلّيّة في أصول الدين — المقرّر التعليميّ (1)",
    publisher: "مركز أصول",
    pages: 504,
    language: "العربية",
    level: "intermediate",
    category: "الحديث",
    desc: "المقرّر الأوّل من سلسلة شرح الأحاديث الكلّيّة: درسان في علوم الحديث، وشرح خمسة وعشرين حديثًا.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D8%A7%D9%84%D9%85%D9%82%D8%B1%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%20%D8%A7%D8%AD%D8%A7%D8%AF%D9%8A%D8%AB%20%D9%83%D9%84%D9%8A%D8%A9%201.png`,
    url: "https://osoulstore.com/ar/book/ar/principal_hadiths_curriculum_1",
  },
  {
    id: "hadiths-2",
    title: "الأحاديث الكلّيّة في أصول الدين — المقرّر التعليميّ (2)",
    publisher: "مركز أصول",
    pages: 540,
    language: "العربية",
    level: "intermediate",
    category: "الحديث",
    desc: "المقرّر الثاني من السلسلة: درسان في علوم الحديث، وشرح خمسة وعشرين حديثًا.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D8%A7%D9%84%D9%85%D9%82%D8%B1%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%20%D8%A7%D8%AD%D8%A7%D8%AF%D9%8A%D8%AB%20%D9%83%D9%84%D9%8A%D8%A9%202.png`,
    url: "https://osoulstore.com/ar/book/ar/principal_hadiths_curriculum_2",
  },
  {
    id: "hadiths-3",
    title: "الأحاديث الكلّيّة في أصول الدين — المقرّر التعليميّ (3)",
    publisher: "مركز أصول",
    pages: 464,
    language: "العربية",
    level: "intermediate",
    category: "الحديث",
    desc: "المقرّر الثالث من السلسلة: درسان في علوم الحديث، وشرح خمسة وعشرين حديثًا.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D8%A7%D9%84%D9%85%D9%82%D8%B1%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%20%D8%A7%D8%AD%D8%A7%D8%AF%D9%8A%D8%AB%20%D9%83%D9%84%D9%8A%D8%A9%203.png`,
    url: "https://osoulstore.com/ar/book/ar/principal_hadiths_curriculum_3",
  },
  {
    id: "hadiths-4",
    title: "الأحاديث الكلّيّة في أصول الدين — المقرّر التعليميّ (4)",
    publisher: "مركز أصول",
    pages: 450,
    language: "العربية",
    level: "intermediate",
    category: "الحديث",
    desc: "المقرّر الرابع من السلسلة: درسان في علوم الحديث، وشرح خمسة وعشرين حديثًا.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D8%A7%D9%84%D9%85%D9%82%D8%B1%D8%B1%20%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85%D9%8A%20%D8%A7%D8%AD%D8%A7%D8%AF%D9%8A%D8%AB%20%D9%83%D9%84%D9%8A%D8%A9%204.png`,
    url: "https://osoulstore.com/ar/book-list/arabic/principal_hadiths_covering_areas_of_the_faith_understanding_and_implementation_educational_curriculum_4",
  },

  // Advanced — سلسلة مداخل العلوم الشرعيّة
  {
    id: "madakhil-1",
    title: "مداخل العلوم الشرعيّة (1): مدخل إلى علوم القرآن الكريم",
    publisher: "مركز أصول",
    pages: 310,
    language: "العربية",
    level: "advanced",
    category: "علوم القرآن",
    desc: "تعريف بنشأة علوم القرآن الكريم وشرح العلاقة بينها وبيان أثرها في العلوم الإسلاميّة الأخرى.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%85%D9%86%D9%87%D8%AC%20%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86%20%D9%88%D8%B9%D9%84%D9%88%D9%85%D9%87.jpg`,
    url: "https://osoulstore.com/ar/book/ar/introduction_to_the_quran",
  },
  {
    id: "madakhil-2",
    title: "مداخل العلوم الشرعيّة (2): مدخل إلى الحديث النبويّ وعلومه",
    publisher: "مركز أصول",
    pages: 234,
    language: "العربية",
    level: "advanced",
    category: "علوم الحديث",
    desc: "التعريف بنشأة علوم الحديث، وكيفيّة تدوين الحديث النبويّ، وجهود العلماء في خدمته.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%85%D9%86%D9%87%D8%AC%20%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB%20%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A%20.jpg`,
    url: "https://osoulstore.com/ar/book/ar/sciences_of_the_authentic_hadith",
  },
  {
    id: "madakhil-3",
    title: "مداخل العلوم الشرعيّة (3): مدخل إلى علوم العقيدة الإسلاميّة",
    publisher: "مركز أصول",
    pages: 178,
    language: "العربية",
    level: "advanced",
    category: "العقيدة",
    desc: "تعريف بعلوم العقيدة الإسلاميّة ومباحثها وأثرها في بناء التصوّر الإسلاميّ.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%85%D9%86%D9%87%D8%AC%20%D8%A7%D9%84%D8%B9%D9%82%D9%8A%D8%A9%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A%D8%A9.jpg`,
    url: "https://osoulstore.com/ar/book/ar/islamic_faith_sciences",
  },
  {
    id: "madakhil-4",
    title: "مداخل العلوم الشرعيّة (4): مدخل الفقه الإسلاميّ وأصوله",
    publisher: "مركز أصول",
    pages: 244,
    language: "العربية",
    level: "advanced",
    category: "الفقه والأصول",
    desc: "تعريف بعلمَي الفقه وأصوله، وبيان أهميّتهما وموضوعاتهما وخصائص كلّ علم ومراحل نشأته وأبرز علمائه.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%85%D9%86%D9%87%D8%AC%20%D8%A7%D9%84%D9%81%D9%82%D9%87%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A.jpg`,
    url: "https://osoulstore.com/ar/book/ar/introduction_to_fiqh",
  },
  {
    id: "madakhil-5",
    title: "مداخل العلوم الشرعيّة (5): مدخل إلى علم السيرة النبويّة",
    publisher: "مركز أصول",
    pages: 138,
    language: "العربية",
    level: "advanced",
    category: "السيرة",
    desc: "تعريف بنشأة علم السيرة النبويّة وخصائصه وموضوعاته، وبيان مصادره وكيفيّة التعامل مع مروياته.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%85%D9%86%D9%87%D8%AC%20%D8%B9%D9%84%D9%85%20%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9.png`,
    url: "https://osoulstore.com/ar/book/ar/muhammads_biography",
  },
  {
    id: "madakhil-6",
    title: "مداخل العلوم الشرعيّة (6): مدخل إلى علم الأخلاق الإسلاميّة",
    publisher: "مركز أصول",
    pages: 132,
    language: "العربية",
    level: "advanced",
    category: "الأخلاق",
    desc: "تعريف بنشأة علم الأخلاق الإسلاميّة، وبيان مصادره وثمرة تعلّمه وأشهر مؤلّفاته.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%85%D9%86%D9%87%D8%AC%20%D8%A7%D9%84%D8%A3%D8%AE%D9%84%D8%A7%D9%82%20%D8%A7%D9%84%D8%A5%D8%B3%D9%84%D8%A7%D9%85%D9%8A%D8%A9%20.jpg`,
    url: "https://osoulstore.com/ar/book/ar/islamic_ethics",
  },
  {
    id: "madakhil-7",
    title: "مداخل العلوم الشرعيّة (7): مدخل إلى علوم اللغة العربيّة",
    publisher: "مركز أصول",
    pages: 232,
    language: "العربية",
    level: "advanced",
    category: "اللغة العربية",
    desc: "تعريف بنشأة علوم اللغة العربيّة وموضوعاتها، وشرح العلاقة بين علومها، وبيان أثرها في العلوم الإسلاميّة.",
    cover: `${COVER}%D8%BA%D9%84%D8%A7%D9%81%20%D9%85%D9%86%D9%87%D8%AC%20%D8%B9%D9%84%D9%88%D9%85%20%D9%84%D9%84%D8%BA%D8%A9%20%D8%A7%D9%84%D8%B9%D8%B1%D8%A8%D9%8A%D8%A9.jpg`,
    url: "https://osoulstore.com/ar/book/ar/the_arabic_sciences",
  },
];

const LEVELS: { key: Level | "all"; label: string; hint: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "all", label: "الكلّ", hint: "جميع المستويات", icon: Layers },
  { key: "beginner", label: "مبتدئ", hint: "للمسلم الجديد والباحث", icon: Sparkles },
  { key: "intermediate", label: "متوسّط", hint: "لمن أتقن الأساسيّات", icon: BookOpen },
  { key: "advanced", label: "متقدّم", hint: "لطالب العلم الشرعيّ", icon: GraduationCap },
];

export const Route = createFileRoute("/osoul-books")({
  head: () => ({
    meta: [
      { title: "المكتبة المنهجيّة — مركز أصول | الفرقان" },
      {
        name: "description",
        content:
          "قائمة كتب مركز أصول التعليميّة مصنّفة حسب المستوى (مبتدئ، متوسّط، متقدّم) واللغة والموضوع، مع رابط مباشر لكلّ كتاب.",
      },
      { property: "og:title", content: "المكتبة المنهجيّة — مركز أصول" },
      {
        property: "og:description",
        content: "مناهج ومقرّرات للتعريف بالإسلام بلغاتٍ متعدّدة — مصنّفة حسب المستوى.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/osoul-books" }],
  }),
  component: OsoulBooksPage,
});

function OsoulBooksPage() {
  const [level, setLevel] = useState<Level | "all">("all");
  const [lang, setLang] = useState<string>("all");
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const languages = useMemo(
    () => Array.from(new Set(BOOKS.map((b) => b.language))).sort(),
    [],
  );
  const categories = useMemo(
    () => Array.from(new Set(BOOKS.map((b) => b.category))).sort(),
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOKS.filter((b) => {
      if (level !== "all" && b.level !== level) return false;
      if (lang !== "all" && b.language !== lang) return false;
      if (category !== "all" && b.category !== category) return false;
      if (q && !`${b.title} ${b.desc} ${b.category}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [level, lang, category, query]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: BOOKS.length, beginner: 0, intermediate: 0, advanced: 0 };
    for (const b of BOOKS) c[b.level] = (c[b.level] ?? 0) + 1;
    return c;
  }, []);

  return (
    <div dir="rtl" className="min-h-screen bg-background font-arabic">
      <SiteHeader lang="ar" />
      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div className="text-[10px] tracking-[0.4em] font-display text-gold uppercase mb-4">
              OSOUL · TEXTBOOK LIBRARY
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">
              المكتبة المنهجيّة — مركز أصول
            </h1>
            <p className="text-foreground/70 max-w-2xl mx-auto leading-loose text-lg">
              مقرّرات ومناهج معتمدة من مؤسّسة أصول العالميّة، مصنّفة حسب المستوى واللغة والموضوع؛ ليختار كلّ زائرٍ ما يناسب مرحلته.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="px-6 mt-10">
          <div className="max-w-6xl mx-auto">
            {/* Levels */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {LEVELS.map((l) => {
                const Icon = l.icon;
                const active = level === l.key;
                const count = counts[l.key] ?? 0;
                return (
                  <button
                    key={l.key}
                    onClick={() => setLevel(l.key)}
                    className={`text-right rounded-2xl border p-4 transition ${
                      active
                        ? "border-gold bg-gold/10 shadow-elegant"
                        : "border-border/60 hover:border-gold/50 bg-card"
                    }`}
                    aria-pressed={active}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-9 h-9 rounded-xl bg-gold-gradient text-white flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs text-foreground/60">{count} كتاب</span>
                    </div>
                    <div className="font-display font-bold text-primary text-lg">{l.label}</div>
                    <div className="text-xs text-foreground/60 mt-1">{l.hint}</div>
                  </button>
                );
              })}
            </div>

            {/* Search + selects */}
            <div className="grid gap-3 md:grid-cols-[1fr_auto_auto_auto] items-stretch">
              <label className="relative">
                <Search className="w-4 h-4 absolute top-1/2 -translate-y-1/2 start-3 text-foreground/50 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث في العنوان أو الوصف…"
                  className="w-full h-11 rounded-xl border border-border/60 bg-card ps-10 pe-4 text-sm outline-none focus:border-gold"
                />
              </label>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="h-11 rounded-xl border border-border/60 bg-card px-4 text-sm outline-none focus:border-gold"
                aria-label="اللغة"
              >
                <option value="all">كلّ اللغات</option>
                {languages.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-11 rounded-xl border border-border/60 bg-card px-4 text-sm outline-none focus:border-gold"
                aria-label="الموضوع"
              >
                <option value="all">كلّ المواضيع</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <button
                onClick={() => { setLevel("all"); setLang("all"); setCategory("all"); setQuery(""); }}
                className="h-11 rounded-xl border border-border/60 bg-card px-4 text-sm hover:border-gold/60 transition"
              >
                إعادة تعيين
              </button>
            </div>

            <div className="text-xs text-foreground/60 mt-3">
              عرض <span className="text-gold font-bold">{filtered.length}</span> من أصل {BOOKS.length} كتاب
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="px-6 mt-10">
          <div className="max-w-6xl mx-auto">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-border/60 bg-card p-10 text-center text-foreground/70">
                لا توجد نتائج مطابقة — جرّب تخفيف الفلاتر.
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((b) => (
                  <article
                    key={b.id}
                    className="group rounded-3xl border border-border/60 bg-card overflow-hidden hover:border-gold/50 hover:shadow-elegant transition flex flex-col"
                  >
                    <div className="aspect-[4/5] bg-muted overflow-hidden">
                      <img
                        src={b.cover}
                        alt={b.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.opacity = "0.15";
                        }}
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex flex-wrap gap-2 mb-3 text-[10px] font-display tracking-widest uppercase">
                        <span className="px-2 py-1 rounded-full bg-gold/10 text-gold">{levelLabel(b.level)}</span>
                        <span className="px-2 py-1 rounded-full bg-accent text-foreground/70">{b.language}</span>
                        <span className="px-2 py-1 rounded-full bg-emerald/10 text-emerald">{b.category}</span>
                      </div>
                      <h3 className="font-display font-bold text-primary text-lg leading-tight mb-2">
                        {b.title}
                      </h3>
                      <div className="text-xs text-foreground/60 mb-3">
                        {b.publisher} · {b.pages} صفحة
                      </div>
                      <p className="text-sm text-foreground/75 leading-relaxed mb-5 flex-1">
                        {b.desc}
                      </p>
                      <a
                        href={b.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 h-10 rounded-full bg-gold-gradient text-white text-sm font-semibold hover:shadow-glow transition-shadow"
                      >
                        صفحة الكتاب
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Source note */}
        <section className="px-6 mt-16">
          <div className="max-w-6xl mx-auto rounded-3xl border border-border/60 bg-muted/30 p-6 text-sm text-foreground/70 leading-loose">
            المصدر: مكتبة الكتب المنهجيّة لمركز أصول العالميّة —
            {" "}
            <a
              href="https://osoulstore.com/ar/book-list/textbook"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              osoulstore.com/ar/book-list/textbook
            </a>
            . نُحيلك مباشرةً إلى الصفحة الرسميّة لكلّ كتاب لضمان اعتماد النسخة الأصليّة.
          </div>
        </section>
      </main>
    </div>
  );
}

function levelLabel(l: Level) {
  return l === "beginner" ? "مبتدئ" : l === "intermediate" ? "متوسّط" : "متقدّم";
}
