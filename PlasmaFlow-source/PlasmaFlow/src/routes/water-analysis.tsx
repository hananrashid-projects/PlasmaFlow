import { createFileRoute } from "@tanstack/react-router";
import { WaterAnalysis } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";

export const Route = createFileRoute("/water-analysis")({
  head: () =>
    pageHead(
      "Water analysis",
      "Evidence-led interpretation of water-property changes with plasma ON.",
    ),
  component: WaterAnalysis,
});
