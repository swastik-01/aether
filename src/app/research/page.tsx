import type { Metadata } from "next";
import { ResearchArchiveClient } from "@/components/sections/ResearchArchiveClient";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Technical monographs and formal verification papers from AETHER Research Lab.",
};

export default function ResearchPage() {
  return <ResearchArchiveClient />;
}
