import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/puppies")({ component: () => <Outlet /> });
