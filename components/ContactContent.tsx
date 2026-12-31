"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";
import ProjectInquiryForm from "@/components/ProjectInquiryForm";

export default function ContactContent() {
  const { lang } = useLanguage();
  const contact = getCopy(lang).contactPage;

  return (
    <div className="bg-secondary/30 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-grotesk text-sm font-medium text-primary">
                {contact.eyebrow}
              </p>
              <h1 className="mt-2 font-display text-5xl tracking-wide text-foreground uppercase sm:text-6xl">
                {contact.headlinePrefix}{" "}
                <span className="font-editorial font-normal tracking-normal text-primary lowercase italic">
                  {contact.headlineAccent}
                </span>
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {contact.intro}
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-background p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {contact.salesLabel}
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
                  <p className="text-sm font-semibold text-foreground">
                    {contact.emailLabel}
                  </p>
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
                    {contact.hqLabel}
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
                    {contact.responseTitle}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {contact.responseDesc}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="mb-4 font-avant text-xl font-bold text-foreground">
              {contact.formHeading}
            </h2>
            <ProjectInquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
