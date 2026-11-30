import { createFileRoute } from "@tanstack/react-router";
import { Constants } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/constants")({
  head: () =>
    pageHead(
      "Constants and assumptions",
      "Review fixed scientific conditions and interpretation boundaries.",
    ),
  component: Constants,
});
