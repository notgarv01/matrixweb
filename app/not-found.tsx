import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-24 text-slate-900">
      <div className="max-w-md space-y-5 text-center">
        <p className="font-mono text-xs font-semibold tracking-wider text-[#0B74B0] uppercase">
          404
        </p>
        <h1 className="font-display text-5xl tracking-wide text-slate-900 uppercase">
          Page not found
        </h1>
        <p className="font-grotesk text-sm leading-relaxed text-slate-600">
          The page you looked for is not here or moved. Check the address or go back home.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B74B0] px-5 py-2 font-avant text-xs font-bold text-white transition-colors hover:bg-[#167494]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
