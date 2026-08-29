import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/ja")({
  component: () => <Outlet />,
});
