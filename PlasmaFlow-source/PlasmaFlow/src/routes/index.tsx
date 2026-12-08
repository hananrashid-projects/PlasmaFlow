import { createFileRoute } from "@tanstack/react-router";
import { Overview } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Dashboard",
      "Experimental analysis and ML-assisted plasma desalination process optimization.",
    ),
  component: Overview,
});
