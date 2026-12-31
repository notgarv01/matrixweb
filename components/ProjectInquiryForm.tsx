"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { useBrandPalette } from "@/lib/brand-palette";
import { SITE_CONFIG } from "@/lib/data";
import { useLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";
import { cn } from "@/lib/utils";

export default function ProjectInquiryForm({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const { mode } = useBrandPalette();
  const { lang } = useLanguage();
  const cgCopy = getCopy(lang).contactGlobe;
  const fields = getCopy(lang).contactPage.fields;
  const isMono = mode === "mono";
  const isLogo = mode === "logo";
  const [selectedService, setSelectedService] = useState<string>(
    cgCopy.serviceOptions[0]
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isDark = variant === "dark";
  const cardRef = useRef<HTMLFormElement | null>(null);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const springCfg = { stiffness: 220, damping: 24, mass: 0.7 };
  const rotateY = useSpring(
    useTransform(normX, [-0.5, 0.5], [-4, 4]),
    springCfg
  );
  const rotateX = useSpring(
    useTransform(normY, [-0.5, 0.5], [4, -4]),
    springCfg
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLFormElement>) => {
      if (!isDark || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      normX.set((e.clientX - rect.left) / rect.width - 0.5);
      normY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [isDark, normX, normY]
  );

  const handleMouseLeave = useCallback(() => {
    normX.set(0);
    normY.set(0);
  }, [normX, normY]);

  const summaryText = `Project Inquiry: ${selectedService}\nName: ${name}\nEmail: ${email}${
    phone ? `\nPhone: ${phone}` : ""
  }\nDetails: ${message}`;

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `New Inquiry: ${selectedService} (${name})`
  )}&body=${encodeURIComponent(summaryText)}`;

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    summaryText
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "flex flex-col items-start justify-center rounded-2xl border p-8",
          isDark
            ? "border-white/12 bg-white/5 text-white"
            : "border-slate-200 bg-white text-slate-900 shadow-xs"
        )}
      >
        <div
          className={
            isMono
              ? "mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white"
              : "mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400"
          }
        >
          <CheckCircle2 className={isMono ? "h-6 w-6 text-[var(--brand-dark-accent)]" : "h-6 w-6"} />
        </div>
        <h3 className="font-avant text-xl font-bold">
          {lang === "hi"
            ? `Message bhejne ke liye ready hai, ${name}`
            : `Ready to send, ${name}`}
        </h3>
        <p
          className={cn(
            "mt-2 font-grotesk text-sm leading-relaxed",
            isDark ? "text-slate-300" : "text-slate-600"
          )}
        >
          {lang === "hi" ? (
            <>
              Aapki <span className="font-semibold">{selectedService}</span>{" "}
              inquiry email app mein open ho chuki hai. Aap chahein toh isse
              directly WhatsApp par bhi bhej sakte hain.
            </>
          ) : (
            <>
              Your inquiry draft for{" "}
              <span className="font-semibold">{selectedService}</span> opened in
              your email app. You can also send it on WhatsApp right away.
            </>
          )}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isMono
                ? "inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-400 bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
                : "inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            }
          >
            <MessageCircle className="h-4 w-4" />
            <span>
              {lang === "hi" ? "WhatsApp Par Bhejein" : "Send on WhatsApp"}
            </span>
          </a>
          <a
            href={mailtoHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--brand-light-primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--brand-light-primary-hover)]"
          >
            <Mail className="h-4 w-4" />
            <span>
              {lang === "hi" ? "Email Dubara Kholein" : "Open Email Again"}
            </span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
            }}
            className={cn(
              "inline-flex min-h-[44px] items-center rounded-lg border px-4 py-2 text-sm font-semibold",
              isDark
                ? "border-white/15 text-white hover:bg-white/10"
                : "border-slate-200 text-slate-800 hover:bg-slate-50"
            )}
          >
            {lang === "hi" ? "Details Edit Karein" : "Edit message"}
          </button>
        </div>
      </div>
    );
  }

  const inputClass = cn(
    "h-11 w-full rounded-lg border px-3.5 text-sm focus:ring-2 focus:outline-none",
    isDark
      ? "border-white/15 bg-slate-950/60 text-white placeholder:text-slate-400 focus:border-[var(--brand-pill-border)] focus:ring-[var(--brand-pill-bg)]"
      : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[var(--brand-light-primary)] focus:ring-[var(--brand-light-primary)]/20"
  );

  const labelClass = cn(
    "mb-1.5 block text-sm font-medium",
    isDark ? "text-slate-200" : "text-slate-800"
  );

  return (
    <div style={isDark ? { perspective: 1100 } : undefined} className="relative">
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[36px] opacity-65 blur-2xl"
          style={{
            background: isLogo
              ? "radial-gradient(circle at 20% 20%, rgba(249,171,25,0.28), transparent 55%), radial-gradient(circle at 80% 80%, rgba(245,32,41,0.24), transparent 55%)"
              : "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.28), transparent 55%), radial-gradient(circle at 80% 80%, rgba(167,139,250,0.26), transparent 55%)",
          }}
        />
      )}

      <motion.form
        ref={cardRef}
        onSubmit={handleSubmit}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          isDark
            ? {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                willChange: "transform",
              }
            : undefined
        }
        className={cn(
          "relative overflow-hidden rounded-3xl border p-6 sm:p-8",
          isDark
            ? "border-white/20 bg-slate-950/65 text-white shadow-[0_28px_70px_rgba(2,6,23,0.75)] backdrop-blur-xl"
            : "border-slate-200 bg-white text-slate-900 shadow-xs"
        )}
      >
        {isDark && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl opacity-55"
            style={{
              padding: "1px",
              mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMask:
                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              maskComposite: "exclude",
              WebkitMaskComposite: "xor",
            }}
          >
            <div
              className="animate-border-beam absolute left-1/2 top-1/2 h-[220%] w-[220%]"
              style={{
                background: isLogo
                  ? "conic-gradient(from 0deg, #F9AB19, #F52029, #2AA4DD, #EC1D3D, #F9AB19)"
                  : "conic-gradient(from 0deg, #38BDF8, #A78BFA, #F472B6, #22D3EE, #38BDF8)",
              }}
            />
          </div>
        )}
      <div className="mb-5">
        <span
          className={cn(
            "font-mono text-xs font-semibold tracking-wider uppercase",
            isDark ? "text-[var(--brand-dark-accent)]" : "text-[var(--brand-light-primary)]"
          )}
        >
          {lang === "hi" ? "Service Select Karein" : "Pick What You Need"}
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {cgCopy.serviceOptions.map((service) => {
            const active = selectedService === service;
            return (
              <button
                key={service}
                type="button"
                onClick={() => setSelectedService(service)}
                className={cn(
                  "min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
                  active
                    ? isDark
                      ? "border-[var(--brand-dark-accent)] bg-[var(--brand-dark-accent)] text-[var(--brand-dark-accent-ink)]"
                      : "border-[var(--brand-light-primary)] bg-[var(--brand-light-primary)] text-white"
                    : isDark
                      ? "border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-[var(--brand-light-primary)]/40 hover:text-slate-900"
                )}
              >
                {service}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className={labelClass}>
            {fields.name}
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Sharma"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="inquiry-email" className={labelClass}>
            {fields.email}
          </label>
          <input
            id="inquiry-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="inquiry-phone" className={labelClass}>
          {fields.phone}
        </label>
        <input
          id="inquiry-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98XXX XXXXX"
          className={inputClass}
        />
      </div>

      <div className="mt-4">
        <label htmlFor="inquiry-message" className={labelClass}>
          {fields.details}
        </label>
        <textarea
          id="inquiry-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={fields.detailsPlaceholder}
          className={cn(
            "w-full rounded-lg border px-3.5 py-2.5 text-sm focus:ring-2 focus:outline-none",
            isDark
              ? "border-white/15 bg-slate-950/60 text-white placeholder:text-slate-400 focus:border-[var(--brand-pill-border)] focus:ring-[var(--brand-pill-bg)]"
              : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[var(--brand-light-primary)] focus:ring-[var(--brand-light-primary)]/20"
          )}
        />
      </div>

      <button
        type="submit"
        className={cn(
          "mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold shadow-xs transition-colors focus:ring-2 focus:outline-none",
          isDark
            ? "bg-[var(--brand-dark-accent)] text-[var(--brand-dark-accent-ink)] hover:bg-[var(--brand-dark-accent-hover)] focus:ring-[var(--brand-pill-bg)]"
            : "bg-[var(--brand-light-primary)] text-white hover:bg-[var(--brand-light-primary-hover)] focus:ring-[var(--brand-light-primary)]/30"
        )}
      >
        <span>{fields.submit}</span>
        <Send className="h-4 w-4" />
      </button>
    </motion.form>
    </div>
  );
}
