import { createFileRoute } from "@tanstack/react-router";
import { WaterProperties } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";

export const Route = createFileRoute("/water-properties")({
  head: () =>
    pageHead(
      "Water properties",
      "Compare measured distillate water properties with plasma ON and OFF.",
    ),
  component: WaterProperties,
});
