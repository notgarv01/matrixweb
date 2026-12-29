import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Briefcase, Globe2, Users } from "lucide-react";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { METRICS, REGION_HUBS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About & Careers",
  description:
    "About Matrix Web Infotech in Udaipur, Rajasthan. Our team builds websites, software tools, and digital campaigns since 2014.",
};

const OPEN_ROLES = [
  {
    title: "Full-Stack Next.js / TypeScript Engineer",
    location: "Udaipur / Hybrid",
    type: "Full-Time",
  },
  {
    title: "UI/UX & Design Systems Designer",
    location: "Udaipur / Hybrid",
    type: "Full-Time",
  },
  {
    title: "Performance Marketing & Technical SEO Specialist",
    location: "Udaipur",
    type: "Full-Time",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
            About Matrix Web Infotech
          </p>
          <h1 className="mt-2 font-display text-5xl tracking-wide text-foreground uppercase sm:text-6xl">
            Websites, Software & Marketing{" "}
            <span className="font-editorial font-normal tracking-normal text-primary lowercase italic">
              Since 2014
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Based in Udaipur, Rajasthan, Matrix Web Infotech builds websites,
            custom software tools, and search campaigns under one team so you
            never have to coordinate separate agencies.
          </p>
        </div>

        {/* Metrics */}
        <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="font-display text-5xl tracking-wide text-foreground">
                <AnimatedCounter value={m.value} suffix={m.suffix} />
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                {m.label}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{m.detail}</p>
            </div>
          ))}
        </div>

        {/* Principles */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <Award className="h-6 w-6 text-primary" />
            <h2 className="mt-4 text-lg font-bold text-foreground">
              Clean Engineering
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Fast loading pages, accessible screens, and organized code come
              built into every project.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="mt-4 text-lg font-bold text-foreground">
              Direct Team Updates
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Weekly previews, direct contact with builders, and honest reports
              tied to actual leads.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <Globe2 className="h-6 w-6 text-primary" />
            <h2 className="mt-4 text-lg font-bold text-foreground">
              Global Delivery
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Serving startups, SMEs, and enterprises across{" "}
              {REGION_HUBS.map((r) => r.region).join(", ")}.
            </p>
          </div>
        </div>

        {/* Careers */}
        <section
          id="careers"
          className="mt-16 rounded-2xl border border-border bg-secondary/40 p-7 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                <Briefcase className="h-3.5 w-3.5" />
                Careers
              </span>
              <h2 className="mt-1.5 text-2xl font-bold text-foreground sm:text-3xl">
                Join Our Team in Udaipur
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 divide-y divide-border rounded-xl border border-border bg-background">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.title}
                className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {role.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {role.location} • {role.type}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  <span>Send Portfolio</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
