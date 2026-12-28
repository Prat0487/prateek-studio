import type { Metadata } from "next";
import { WorkGallery } from "@/components/work/work-gallery";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore filterable software case studies across web applications, 3D & motion, design systems, and AI tools.",
};

export default function WorkPage() {
  return <WorkGallery />;
}
