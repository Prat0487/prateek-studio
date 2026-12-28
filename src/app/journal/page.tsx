import type { Metadata } from "next";
import { JournalList } from "@/components/journal/journal-list";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Engineering articles covering 60fps React motion, Tailwind v4 design tokens, keyboard command palettes, and resilient WebGL.",
};

export default function JournalPage() {
  return <JournalList />;
}
