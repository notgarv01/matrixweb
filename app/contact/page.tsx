import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project with Matrix Web Infotech. Reach our Udaipur engineering & digital solutions team for web development, systems, and growth.",
};

export default function ContactPage() {
  return (
    <div className="bg-secondary/30 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                Get In Touch
              </p>
              <h1 className="mt-2 font-display text-5xl tracking-wide text-foreground uppercase sm:text-6xl">
                Tell Us About Your{" "}
                <span className="font-editorial font-normal tracking-normal text-primary lowercase italic">
                  Project
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Share what you are building and your timeline. We reply within
                one business day with clear next steps.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-background p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Sales & Support
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Sales:{" "}
                    <a
                      href={`tel:${SITE_CONFIG.salesPhone}`}
                      className="hover:text-primary"
                    >
                      {SITE_CONFIG.salesPhone}
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    24/7 Support:{" "}
                    <a
                      href={`tel:${SITE_CONFIG.supportPhone}`}
                      className="hover:text-primary"
                    >
                      {SITE_CONFIG.supportPhone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Headquarters
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Response Time
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Within 24 business hours across IST, GST, GMT & EST
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ProjectInquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
