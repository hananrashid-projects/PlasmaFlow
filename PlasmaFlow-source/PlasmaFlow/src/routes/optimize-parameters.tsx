import { createFileRoute } from "@tanstack/react-router";
import { OptimizeParameters } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";

export const Route = createFileRoute("/optimize-parameters")({
  head: () =>
    pageHead(
      "Optimize parameters",
      "Rank tested plasma desalination operating conditions by the selected objective.",
    ),
  component: OptimizeParameters,
});
