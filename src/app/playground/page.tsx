import type { Metadata } from "next";
import { PlaygroundView } from "@/components/playground/playground-view";

export const metadata: Metadata = {
  title: "Interactive Lab",
  description:
    "Run live browser experiments: 3D Three.js particle formations, Framer Motion spring physics, WCAG contrast auditing, and JSON/Regex tools.",
};

export default function PlaygroundPage() {
  return <PlaygroundView />;
}
