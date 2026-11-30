import { createFileRoute } from "@tanstack/react-router";
import { Prediction } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/run-prediction")({
  head: () =>
    pageHead(
      "Run prediction",
      "Explore demo predictions for plasma-assisted desalination operating conditions.",
    ),
  component: Prediction,
});
