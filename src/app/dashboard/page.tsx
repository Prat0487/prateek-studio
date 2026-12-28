import type { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Live interactive analytics dashboard featuring Recharts visualizations, Core Web Vitals, local activity, and submitted inquiries.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
