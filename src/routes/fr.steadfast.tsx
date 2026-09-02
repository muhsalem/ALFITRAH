import { createFileRoute } from "@tanstack/react-router";
import { MilestoneLanding } from "@/components/site/MilestoneLanding";
import { getLanding, landingHead } from "@/lib/landing-content";

const page = getLanding("steadfast", "fr");

export const Route = createFileRoute("/fr/steadfast")({
  head: () => landingHead(page),
  component: () => <MilestoneLanding page={page} />,
});
