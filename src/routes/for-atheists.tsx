import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ConvertNow } from "@/components/site/ConvertNow";

export const Route = createFileRoute("/for-atheists")({
  head: () => ({
    meta: [
      { title: "For Atheists & Agnostics — Is There a God? | Al-Bayyinah" },
      {
        name: "description",
        content:
          "Six rational arguments for the existence of God — cosmological, fine-tuning, moral, consciousness, contingency, and Qur'anic — for honest skeptics.",
      },
      { property: "og:title", content: "For Atheists & Agnostics — Al-Bayyinah" },
      {
        property: "og:description",
        content: "Honest arguments for God's existence, written for thinking skeptics.",
      },
    ],
    links: [{ rel: "canonical", href: "https://noor.lovable.app/for-atheists" }],
  }),
  component: ForAtheistsPage,
});

const ARGUMENTS = [
  {
    t: "1. The universe had a beginning",
    b: "Modern cosmology (Big Bang, Borde-Guth-Vilenkin theorem) confirms the universe is not eternal. Whatever begins to exist has a cause. The cause of space, time, and matter must itself be timeless, spaceless, immaterial, and unimaginably powerful — a description that fits God, not nothing.",
  },
  {
    t: "2. The universe is finely tuned for life",
    b: "Over 30 physical constants — gravity, electromagnetism, the cosmological constant — are tuned to a precision of 1 in 10^120. Tweak any by a fraction and life is impossible. Physicists call it the most stunning coincidence in science. ‘Multiverse’ is a faith claim with no evidence; design is the simpler answer.",
  },
  {
    t: "3. Objective morality requires a moral lawgiver",
    b: "If atheism is true, ‘rape is wrong’ is just a chemical opinion in your brain — no more true than ‘chocolate is tasty’. Yet every honest human knows torturing a child for fun is really evil, not preferentially evil. Objective moral truths point to an objective moral source.",
  },
  {
    t: "4. Consciousness can't come from atoms",
    b: "Neuroscience has mapped the brain but has not explained why there is subjective experience — why anything ‘feels like’ something. Matter is blind. The fact that you are reading this and aware that you are reading it is something physics alone cannot produce.",
  },
  {
    t: "5. Contingency: why is there something rather than nothing?",
    b: "Every thing in the universe could have not existed. A chain of contingent things, however long, cannot explain itself. There must exist something necessary — that exists by its own nature and depends on nothing. That ‘necessary being’ is what theists call God.",
  },
  {
    t: "6. A 1,400-year-old book that knew what we just discovered",
    b: "The Qur'an describes the expanding universe (51:47), embryology stages (23:12-14), the barrier between salt and fresh water (25:53), iron's cosmic origin (57:25), and mountains as pegs (78:6-7) — centuries before the science. Either an illiterate 7th-century man guessed perfectly, or he received revelation.",
  },
];

function ForAtheistsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="en" />
      <main className="pt-24 pb-32">
        <section className="max-w-3xl mx-auto px-6">
          <p className="text-xs tracking-[0.4em] font-display text-gold uppercase mb-4 text-center">
            For Honest Skeptics
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-primary text-center text-balance leading-tight">
            You don't have to believe blindly.
            <br />
            <span className="text-gold">Just follow the evidence.</span>
          </h1>
          <p className="mt-6 text-lg text-foreground/80 text-center max-w-2xl mx-auto leading-relaxed">
            Six rational arguments for the existence of God. No emotional pressure. No appeal to
            faith first — just reasons a thinking mind can weigh.
          </p>

          <div className="mt-14 grid gap-5">
            {ARGUMENTS.map((a, i) => (
              <article
                key={i}
                className="border border-border/60 rounded-2xl p-6 md:p-7 bg-card/40 hover:border-gold/50 transition"
              >
                <h2 className="font-display text-lg md:text-xl font-semibold text-primary mb-2">
                  {a.t}
                </h2>
                <p className="text-foreground/85 leading-relaxed">{a.b}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 border-l-2 border-gold/60 pl-5 italic text-foreground/85">
            <p className="leading-relaxed">
              "The atheist position requires that the universe came from nothing, life from non-life,
              order from chaos, mind from matter, and morality from molecules — all by accident. The
              theist needs only one assumption: that a wise Creator chose for it to be."
            </p>
          </div>

          <div className="mt-14 text-center bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 arabesque-bg">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
              If you concede God may exist —
            </h3>
            <p className="text-white/85 mb-6 max-w-xl mx-auto">
              the next honest question is: <em>has He spoken to humanity?</em> The Qur'an answers
              that question with a challenge: produce one chapter like it. For 1,400 years no one
              has.
            </p>
            <a
              href="#proofs"
              className="inline-flex items-center px-6 py-3 rounded-full bg-gold-gradient text-white font-semibold hover:shadow-glow transition-shadow"
            >
              See the Qur'anic proofs →
            </a>
          </div>

          <div className="mt-10 text-center">
            <Link to="/en" className="text-sm text-gold hover:underline">
              ← Back to Al-Bayyinah
            </Link>
          </div>
        </section>
      </main>
      <ConvertNow lang="en" />
    </div>
  );
}
