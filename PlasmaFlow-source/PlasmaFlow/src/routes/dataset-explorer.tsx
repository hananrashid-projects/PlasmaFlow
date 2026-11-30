import { createFileRoute } from "@tanstack/react-router";
import { Dataset } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/dataset-explorer")({
  head: () =>
    pageHead(
      "Dataset explorer",
      "Filter and visualize 54 synthetic desalination experimental runs.",
    ),
  component: Dataset,
});
