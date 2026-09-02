import { createFileRoute } from "@tanstack/react-router";
import { MilestoneLanding } from "@/components/site/MilestoneLanding";
import { getLanding, landingHead } from "@/lib/landing-content";

const page = getLanding("steadfast", "en");

export const Route = createFileRoute("/en/steadfast")({
  head: () => landingHead(page),
  component: () => <MilestoneLanding page={page} />,
});
