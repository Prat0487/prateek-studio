import type { Metadata } from "next";
import { ServicesView } from "@/components/services/services-view";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Transparent consulting and freelancing packages for Full-Stack Web Apps, Cloud/DevOps & IaC, and AI/MLOps pipelines.",
};

export default function ServicesPage() {
  return <ServicesView />;
}
