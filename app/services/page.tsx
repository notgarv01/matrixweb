import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  ShieldCheck,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { SERVICE_PILLARS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Company websites, online stores, internal business software, Google marketing, and 24/7 support.",
};

const PILLAR_ICONS = {
  "web-engineering": Code2,
  "enterprise-systems": Workflow,
  "digital-engagement": TrendingUp,
  "it-consulting": ShieldCheck,
} as const;

export default function ServicesPage() {
  return (
    <div className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            Solutions Catalog
          </p>
          <h1 className="mt-2 font-display text-5xl tracking-wide text-foreground uppercase sm:text-6xl">
            Everything Your Business Needs{" "}
            <span className="font-editorial font-normal tracking-normal text-primary lowercase italic">
              Online
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            From a fast website to internal billing software and daily marketing,
            every piece fits together under one clear plan.
          </p>
        </div>

        {/* Anchor Quick Links */}
        <div className="mt-8 flex flex-wrap gap-2.5 border-b border-border pb-6">
          {SERVICE_PILLARS.map((pillar) => (
            <a
              key={pillar.id}
              href={`#${pillar.id}`}
              className="inline-flex min-h-[40px] items-center rounded-full border border-border bg-secondary/60 px-4 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {pillar.title}
            </a>
          ))}
        </div>

        <div className="mt-12 space-y-10">
          {SERVICE_PILLARS.map((pillar) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Code2;
            return (
              <section
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-24 rounded-2xl border border-border bg-card p-7 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
                      <Icon className="h-4 w-4" />
                      <span className="font-mono">{pillar.badge}</span>
                    </div>
                    <h2 className="mt-4 font-avant text-2xl font-bold text-foreground sm:text-3xl">
                      {pillar.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-primary">
                      {pillar.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                    <Link
                      href="/contact"
                      className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      <span>Discuss {pillar.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-xl border border-border bg-background p-5">
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Key Capabilities
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {pillar.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-foreground"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-border bg-background p-5">
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                        Core Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {pillar.deliverables.map((del) => (
                          <li
                            key={del}
                            className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                          >
                            <span className="h-2 w-2 rounded-full bg-primary" />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
