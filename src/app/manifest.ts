import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.name} — Interactive Portfolio & Lab`,
    short_name: "Prateek Studio",
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: "#07080c",
    theme_color: "#6366f1",
  };
}
