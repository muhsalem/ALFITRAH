import { createFileRoute } from "@tanstack/react-router";
import { MilestoneLanding } from "@/components/site/MilestoneLanding";
import { getLanding, landingHead } from "@/lib/landing-content";

const page = getLanding("where-are-you", "en");

export const Route = createFileRoute("/en/where-are-you")({
  head: () => landingHead(page),
  component: () => <MilestoneLanding page={page} />,
});
