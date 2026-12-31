"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  HelpCircle,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { useLanguage, type SiteLanguage } from "@/lib/language";
import { getCopy } from "@/lib/site-copy";
import { cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  actionHref?: string;
  actionLabel?: string;
}

type ConciergeTab = "chat" | "faq";

function buildAiReply(input: string, lang: SiteLanguage): Omit<ChatMessage, "id" | "role"> {
  const q = input.toLowerCase();
  const c = getCopy(lang).concierge;

  if (q.includes("whatsapp") || q.includes("call") || q.includes("phone") || q.includes("contact") || q.includes("baat")) {
    return {
      text:
        lang === "hi"
          ? `Aap hamari Udaipur team se sidhe ${SITE_CONFIG.salesPhone} ya ${SITE_CONFIG.email} par connect kar sakte hain. Kya WhatsApp open karein?`
          : `You can reach our Udaipur team directly at ${SITE_CONFIG.salesPhone} or ${SITE_CONFIG.email}. Want to open WhatsApp right now?`,
      actionHref: `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        "Hi Matrix Web Infotech, I'd like to discuss a project."
      )}`,
      actionLabel: "Open WhatsApp",
    };
  }

  if (q.includes("hire") || q.includes("team") || q.includes("full-time") || q.includes("dedicated")) {
    return {
      text: c.faqs[3].answer,
      actionHref: "/contact",
      actionLabel: lang === "hi" ? "Team Hiring Discuss Karein" : "Discuss Team Hiring",
    };
  }

  if (q.includes("crm") || q.includes("erp") || q.includes("billing") || q.includes("tool") || q.includes("software")) {
    return {
      text:
        lang === "hi"
          ? "Hum aapke business ke workflow ke according custom CRM, GST billing, inventory systems aur WhatsApp lead alerts build karte hain."
          : "We build custom CRMs, GST billing workflows, inventory systems, and WhatsApp lead notifications around your team's workflow.",
      actionHref: "/services#enterprise-systems",
      actionLabel: lang === "hi" ? "Business Systems Dekhein" : "View Business Systems",
    };
  }

  if (q.includes("seo") || q.includes("ads") || q.includes("marketing") || q.includes("lead") || q.includes("support") || q.includes("launch")) {
    return {
      text: c.faqs[2].answer,
      actionHref: "/services#digital-engagement",
      actionLabel: lang === "hi" ? "Growth & Support Dekhein" : "See Growth & Support",
    };
  }

  if (q.includes("price") || q.includes("cost") || q.includes("time") || q.includes("long") || q.includes("website") || q.includes("kitna")) {
    return {
      text: c.faqs[1].answer,
      actionHref: "/contact",
      actionLabel: lang === "hi" ? "Quote Request Karein" : "Request a Quote",
    };
  }

  return {
    text: c.faqs[0].answer,
    actionHref: "/services",
    actionLabel: lang === "hi" ? "Services Dekhein" : "Explore Services",
  };
}

export default function FloatingConcierge() {
  const { lang } = useLanguage();
  const c = getCopy(lang).concierge;

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<ConciergeTab>("chat");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const msgIdRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current && tab === "chat") {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open, tab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || typing) return;

    setTab("chat");

    const userMsg: ChatMessage = {
      id: `u-${++msgIdRef.current}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      const reply = buildAiReply(trimmed, lang);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${++msgIdRef.current}`,
          role: "bot",
          ...reply,
        },
      ]);
      setTyping(false);
    }, 320);
  };

  return (
    <div
      data-concierge="true"
      className="fixed right-5 bottom-5 z-[90] flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Matrix AI Assistant"
            className="mono-surface-card flex h-[500px] w-[min(375px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#070C18]/95 text-white shadow-[0_24px_70px_rgba(2,6,23,0.75)] backdrop-blur-xl"
          >
            {/* Header + Chat/FAQ Tab Switcher */}
            <div className="mono-surface-dark border-b border-white/10 bg-[#0B1224] px-4 pt-3 pb-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--brand-pill-border)] bg-[var(--brand-pill-bg)] text-[var(--brand-dark-accent)]">
                    <Bot className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white">{c.title}</p>
                    <p className="flex items-center gap-1 font-mono text-[10px] text-[var(--brand-dark-secondary)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-dark-accent)]" />
                      {c.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close AI Assistant"
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-xl bg-black/35 p-1">
                <button
                  type="button"
                  onClick={() => setTab("chat")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition",
                    tab === "chat"
                      ? "bg-[var(--brand-dark-accent)] text-[var(--brand-dark-accent-ink)]"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  <Sparkles className="h-3 w-3" />
                  <span>{c.tabChat}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTab("faq")}
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition",
                    tab === "faq"
                      ? "bg-[var(--brand-dark-accent)] text-[var(--brand-dark-accent-ink)]"
                      : "text-slate-300 hover:text-white"
                  )}
                >
                  <HelpCircle className="h-3 w-3" />
                  <span>{c.tabFaq}</span>
                </button>
              </div>
            </div>

            {tab === "faq" ? (
              <div className="flex-1 space-y-2 overflow-y-auto p-3.5">
                <p className="px-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--brand-dark-accent)] uppercase">
                  {c.faqSub}
                </p>
                {c.faqs.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={item.question}
                      className="rounded-xl border border-white/10 bg-white/[0.04]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-white transition hover:text-[var(--brand-dark-accent)]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200",
                            isOpen && "rotate-180 text-[var(--brand-dark-accent)]"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-white/10 px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
                          <p>{item.answer}</p>
                          <button
                            type="button"
                            onClick={() => sendMessage(item.question)}
                            className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--brand-dark-secondary)] hover:text-white"
                          >
                            <span>Ask AI for details</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div
                ref={scrollRef}
                className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-xs"
              >
                <div className="flex flex-col items-start">
                  <div className="max-w-[85%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-3.5 py-2.5 leading-relaxed text-slate-200">
                    {c.welcome}
                  </div>
                </div>
                {messages.map((msg) => {
                  const isUser = msg.role === "user";
                  const isExternal = msg.actionHref?.startsWith("http");
                  return (
                    <div
                      key={msg.id}
                      className={cn(
                        "flex flex-col",
                        isUser ? "items-end" : "items-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed",
                          isUser
                            ? "rounded-br-sm bg-[var(--brand-dark-accent)] font-medium text-[var(--brand-dark-accent-ink)]"
                            : "rounded-bl-sm border border-white/10 bg-white/[0.06] text-slate-200"
                        )}
                      >
                        {msg.text}
                      </div>
                      {msg.actionHref &&
                        msg.actionLabel &&
                        (isExternal ? (
                          <a
                            href={msg.actionHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[var(--brand-cyan-border)] bg-[var(--brand-cyan-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--brand-dark-secondary)] transition hover:brightness-110"
                          >
                            <MessageCircle className="h-3 w-3" />
                            <span>{msg.actionLabel}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : (
                          <Link
                            href={msg.actionHref}
                            onClick={() => setOpen(false)}
                            className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-[var(--brand-cyan-border)] bg-[var(--brand-cyan-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--brand-dark-secondary)] transition hover:brightness-110"
                          >
                            <span>{msg.actionLabel}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        ))}
                    </div>
                  );
                })}
                {typing && (
                  <div className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-3.5 py-2 text-[11px] text-slate-400">
                    <Sparkles className="h-3 w-3 animate-pulse text-[var(--brand-dark-accent)]" />
                    <span>Thinking...</span>
                  </div>
                )}
              </div>
            )}

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
              {c.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-slate-300 transition hover:border-[var(--brand-pill-border)] hover:bg-[var(--brand-pill-bg)] hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-[#0A1020] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={c.inputPlaceholder}
                className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white placeholder:text-slate-500 outline-none focus:border-[var(--brand-pill-border)]"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!input.trim() || typing}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--brand-dark-accent)] text-[var(--brand-dark-accent-ink)] transition hover:bg-[var(--brand-dark-accent-hover)] disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI Chatbot" : "Open Matrix AI Chatbot"}
        aria-expanded={open}
        className="mono-surface-dark inline-flex h-12 items-center gap-2 rounded-full border border-[var(--brand-pill-border)] bg-[#070C18]/95 px-4 text-sm font-semibold text-white shadow-[0_12px_36px_rgba(2,6,23,0.55)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-black focus:outline-none"
      >
        <Sparkles className="h-4 w-4 text-[var(--brand-dark-accent)]" />
        <span className="hidden sm:inline">{c.trigger}</span>
      </button>
    </div>
  );
}
