import type { Metadata } from "next";
import { ContactView } from "@/components/contact/contact-view";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a validated project inquiry, copy direct contact info, inspect live studio hours, and read common FAQs.",
};

export default function ContactPage() {
  return <ContactView />;
}
