import { createFileRoute } from "@tanstack/react-router";
import { MilestoneLanding } from "@/components/site/MilestoneLanding";
import { getLanding, landingHead } from "@/lib/landing-content";

const page = getLanding("where-are-you", "fr");

export const Route = createFileRoute("/fr/where-are-you")({
  head: () => landingHead(page),
  component: () => <MilestoneLanding page={page} />,
});
