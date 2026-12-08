import { createFileRoute } from "@tanstack/react-router";
import { RunHistory } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";

export const Route = createFileRoute("/run-history")({
  head: () => pageHead("Run history", "Review and compare predictions saved in this browser."),
  component: RunHistory,
});
