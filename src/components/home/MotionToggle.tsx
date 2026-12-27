"use client";

import { Bird } from "lucide-react";
import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
const getQuiet = () => document.documentElement.dataset.motion === "quiet";

export function MotionToggle() {
  const quiet = useSyncExternalStore(subscribe, getQuiet, () => false);

  function toggle() {
    const next = quiet ? "on" : "quiet";
    document.documentElement.dataset.motion = next;
    try { localStorage.setItem("motion", next); } catch {}
    listeners.forEach((fn) => fn());
  }

  return (
    <button type="button" onClick={toggle} aria-pressed={quiet} className="inline-flex items-center gap-gutter-xs rounded-full border border-outline px-gutter-md py-gutter-xs text-warm-white transition-colors hover:border-antique-gold hover:text-warm-beige">
      <Bird size={14} aria-hidden />
      <span className="font-label text-label-sm uppercase">{quiet ? "Quiet Mode" : "Motion On"}</span>
    </button>
  );
}
