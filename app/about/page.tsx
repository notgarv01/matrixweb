import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About & Careers",
  description:
    "About Matrix Web Infotech in Udaipur, Rajasthan. Our team builds websites, software tools, and digital campaigns since 2014.",
};

export default function AboutPage() {
  return <AboutContent />;
}
