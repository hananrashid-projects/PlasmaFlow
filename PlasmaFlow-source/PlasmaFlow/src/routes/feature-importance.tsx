import { createFileRoute } from "@tanstack/react-router";
import { Importance } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/feature-importance")({
  head: () =>
    pageHead(
      "Feature importance",
      "Inspect illustrative model-specific temperature, run-time and plasma contributions.",
    ),
  component: Importance,
});
