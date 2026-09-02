import { createFileRoute } from "@tanstack/react-router";
import { MilestoneLanding } from "@/components/site/MilestoneLanding";
import { getLanding, landingHead } from "@/lib/landing-content";

const page = getLanding("islam-10", "en");

export const Route = createFileRoute("/en/islam-10")({
  head: () => landingHead(page),
  component: () => <MilestoneLanding page={page} />,
});
