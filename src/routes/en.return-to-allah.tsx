import { createFileRoute } from "@tanstack/react-router";
import { MilestoneLanding } from "@/components/site/MilestoneLanding";
import { getLanding, landingHead } from "@/lib/landing-content";

const page = getLanding("return-to-allah", "en");

export const Route = createFileRoute("/en/return-to-allah")({
  head: () => landingHead(page),
  component: () => <MilestoneLanding page={page} />,
});
