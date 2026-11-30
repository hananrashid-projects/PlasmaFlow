import { createFileRoute } from "@tanstack/react-router";
import { Comparison } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/model-comparison")({
  head: () =>
    pageHead(
      "Model comparison",
      "Compare seven illustrative machine-learning models using condition-aware validation.",
    ),
  component: Comparison,
});
