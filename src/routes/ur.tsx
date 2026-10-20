import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/ur")({ component: () => <Outlet /> });
