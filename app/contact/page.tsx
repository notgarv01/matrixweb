import type { Metadata } from "next";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project with Matrix Web Infotech. Reach our Udaipur engineering & digital solutions team for web development, systems, and growth.",
};

export default function ContactPage() {
  return <ContactContent />;
}
