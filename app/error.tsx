"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-24 text-slate-900">
      <div className="max-w-md space-y-5 text-center">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#0B74B0] uppercase">
          Something went wrong
        </p>
        <h1 className="font-display text-5xl tracking-wide text-slate-900 uppercase">
          Page could not load
        </h1>
        <p className="font-grotesk text-sm leading-relaxed text-slate-600">
          An unexpected error interrupted this page. Try reloading, or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B74B0] px-5 py-2 font-avant text-xs font-bold text-white transition-colors hover:bg-[#167494]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-full border border-slate-200 px-5 py-2 font-avant text-xs font-bold text-slate-800 hover:bg-slate-50"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}
