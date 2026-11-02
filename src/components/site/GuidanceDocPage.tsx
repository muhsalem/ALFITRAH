import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPublishedCms } from "@/lib/cms.functions";
import { decodeTrust } from "@/lib/page-translations";
import { hasCompletedReview } from "@/lib/guidance-review";
import { DocPage } from "./DocPage";
import { PageLanguageBar } from "./PageLanguageBar";

export function GuidanceDocPage({ slug, eyebrow, content }: { slug: string; eyebrow: string; content: { title: string; summary: string; body: string; reviewNote?: string } }) {
  const fetchCms = useServerFn(getPublishedCms);
  const { data } = useQuery({ queryKey: ["cms-translation", "ar", slug], queryFn: () => fetchCms({ data: { kind: "article", locale: "ar" } }), staleTime: 5 * 60 * 1000, retry: false });
  const entry = data?.find((row) => row.slug === slug);
  const decoded = entry ? decodeTrust(entry.body) : null;
  const title = entry?.title ?? content.title;
  const intro = entry?.summary ?? content.summary;
  const text = decoded?.text ?? content.body;
  const approved = !!entry && hasCompletedReview(decoded?.trust ?? null, entry.title, entry.summary, text);
  const sections = text.split(/\n{2,}/).map((paragraph) => {
    const [heading, ...body] = paragraph.split("\n");
    return { heading: heading ?? "", body };
  });
  return <DocPage eyebrow={eyebrow} title={title} intro={intro} sections={sections} path={`/${slug}`} reviewTrust={approved ? decoded?.trust : null} footer={<>
    {!approved && <p className="text-sm text-muted-foreground leading-loose">{content.reviewNote}</p>}
    <PageLanguageBar path={`/${slug}`} />
  </>} />;
}