import type { Metadata } from "next";
import { AboutView } from "@/components/about/about-view";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, engineering principles, capability matrix, and career timeline behind Aether Studio.",
};

export default function AboutPage() {
  return <AboutView />;
}
