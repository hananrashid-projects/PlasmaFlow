import { createFileRoute } from "@tanstack/react-router";
import { Benefit } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/plasma-benefit-map")({
  head: () =>
    pageHead(
      "Plasma benefit map",
      "Explore supplied recovery and evaporation plasma effects across nine operating points.",
    ),
  component: Benefit,
});
