"use client";

import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { CLIENT_CASE_STUDIES, CLIENT_TESTIMONIALS } from "@/lib/data";

export function ClientProofSection() {
  return (
    <section
      aria-label="Client Outcomes and Testimonials"
      className="relative bg-white py-20 text-slate-900 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Anti-Fluff Positioning Band (Cooth + Web Labs inspired) */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[var(--brand-light-primary)] uppercase">
              The Matrix Difference
            </p>
            <h2 className="mt-2 font-display text-4xl tracking-wide text-slate-950 uppercase sm:text-5xl">
              No Handoffs.{" "}
              <span className="font-editorial font-normal tracking-normal text-[var(--brand-light-primary)] lowercase italic">
                no black boxes.
              </span>
            </h2>
            <p className="mt-3 font-grotesk text-base leading-relaxed text-slate-600">
              Freelancers vanish mid-sprint. Big agencies pitch with seniors and
              hand your project to juniors. Since 2014, the Udaipur engineers
              you meet on day one build your site, CRM, and ad pipeline under
              one roof.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full bg-slate-950 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            <span>Book 30-Min Intro Call</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* ROI-Stamped Case Studies (Nirvana + Web Labs inspired) */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CLIENT_CASE_STUDIES.map((cs) => (
            <div
              key={cs.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-slate-500 uppercase">
                    {cs.industry} · {cs.location}
                  </span>
                </div>
                <div className="mt-3 inline-flex rounded-full bg-[var(--brand-light-primary)]/10 px-3 py-1 font-mono text-[11px] font-bold text-[var(--brand-light-primary)]">
                  {cs.roiStamp}
                </div>
                <h3 className="mt-3 font-avant text-xl font-bold text-slate-950">
                  {cs.client}
                </h3>
                <p className="mt-2 font-grotesk text-sm leading-relaxed text-slate-600">
                  {cs.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-4">
                {cs.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Client Quotes */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CLIENT_TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <Quote className="h-5 w-5 text-[var(--brand-light-primary)] opacity-60" />
                <p className="mt-3 font-grotesk text-sm leading-relaxed text-slate-700">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-avant text-sm font-bold text-slate-950">
                  {t.author}
                </p>
                <p className="font-mono text-[11px] text-slate-500">
                  {t.role}, {t.company} · {t.location}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
