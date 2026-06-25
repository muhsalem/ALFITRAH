type Lang = "ar" | "en";

type Video = {
  id: string; // YouTube ID
  name: string;
  from: string;
  titleAr: string;
  titleEn: string;
};

// Public, widely-shared conversion testimonies on YouTube.
const VIDEOS: Video[] = [
  {
    id: "Xn7lPRDhgM0",
    name: "Yusuf Estes",
    from: "USA — former Christian preacher",
    titleAr: "كنتُ قسًّا… كيف أسلمت؟",
    titleEn: "I was a preacher — how I embraced Islam",
  },
  {
    id: "8Vd3oP-DVVk",
    name: "Yusha Evans",
    from: "USA — former Christian",
    titleAr: "رحلتي من المسيحية إلى الإسلام",
    titleEn: "My journey from Christianity to Islam",
  },
  {
    id: "FY2BLm2Yo1A",
    name: "Lauren Booth",
    from: "UK — journalist",
    titleAr: "صحفية بريطانية تحكي قصة إسلامها",
    titleEn: "A British journalist's story",
  },
  {
    id: "X3wL3-RyQpE",
    name: "Hamza Tzortzis",
    from: "UK — former agnostic",
    titleAr: "من الإلحاد إلى اليقين",
    titleEn: "From doubt to certainty",
  },
];

export function VideoStories({ lang = "ar" }: { lang?: Lang }) {
  const isAr = lang === "ar";
  return (
    <section id="video-stories" className="relative py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <div className="inline-block text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">
            Watch · Real Faces
          </div>
          <h2 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-3 text-balance">
            {isAr ? "شاهد قصصهم بأعينهم" : "Watch their stories — in their own words"}
          </h2>
          <p className="text-sm md:text-base text-muted-foreground tracking-wide" dir="ltr">
            {isAr
              ? "ليست نصوصًا… وجوهٌ حقيقية، أصواتٌ حقيقية، قصصٌ موثّقة على يوتيوب."
              : "Not text — real faces, real voices, publicly documented on YouTube."}
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gold-gradient" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {VIDEOS.map((v) => (
            <article
              key={v.id}
              className="group bg-card border border-border/60 rounded-2xl overflow-hidden hover:border-gold/50 hover:shadow-elegant transition-all"
            >
              <div className="relative aspect-video bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                  title={isAr ? v.titleAr : v.titleEn}
                  loading="lazy"
                  allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="font-arabic text-lg font-bold text-primary mb-1">
                  {isAr ? v.titleAr : v.titleEn}
                </h3>
                <div dir="ltr" className="text-xs text-muted-foreground">
                  <span className="text-gold">{v.name}</span> · {v.from}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-10 max-w-2xl mx-auto" dir="ltr">
          Videos hosted on YouTube. We do not own the content; all rights belong to the original creators.
        </p>
      </div>
    </section>
  );
}
