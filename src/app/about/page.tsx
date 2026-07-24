import type { Metadata } from "next";

import { AboutPageContent } from "@/components/sections/about-page-content";

export const metadata: Metadata = {
  title: "About | Denesh S",
  description:
    "The story behind Denesh S: from UI/UX design to building agentic AI products.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}
