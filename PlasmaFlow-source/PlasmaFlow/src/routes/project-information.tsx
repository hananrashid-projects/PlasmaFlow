import { createFileRoute } from "@tanstack/react-router";
import { Project } from "@/components/dashboard/pages";
import { pageHead } from "@/components/dashboard/shell";
export const Route = createFileRoute("/project-information")({
  head: () =>
    pageHead(
      "Project information",
      "Research objectives and partners for solar-assisted plasma desalination and brine valorization.",
    ),
  component: Project,
});
