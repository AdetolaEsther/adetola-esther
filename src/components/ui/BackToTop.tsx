"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop({ className }: { className?: string }) {
  return (
    <button
      type="button"
      // Smoothness comes from CSS scroll-behavior, which respects reduced motion.
      onClick={() => window.scrollTo({ top: 0 })}
      className={`inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase transition-colors ${className ?? ""}`}
    >
      Back to top <ArrowUp size="1.1em" aria-hidden />
    </button>
  );
}
