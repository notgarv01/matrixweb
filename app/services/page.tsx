import type { Metadata } from "next";
import ServicesContent from "@/components/ServicesContent";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Company websites, online stores, internal business software, Google marketing, and 24/7 support.",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
