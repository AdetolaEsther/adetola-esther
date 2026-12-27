"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { FlyingBird, PerchedBird } from "./Birds";

const FlightContext = createContext<{ flying: boolean; flyTo: (e: React.MouseEvent<HTMLAnchorElement>) => void } | null>(null);

/** True when motion should be skipped: system setting or the Quiet Mode toggle. */
const isQuiet = () =>
  document.documentElement.dataset.motion === "quiet" ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function FlightProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [flying, setFlying] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function flyTo(e: React.MouseEvent<HTMLAnchorElement>) {
    // Leave new-tab clicks alone; skip the flight when motion is reduced.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || isQuiet()) return;
    e.preventDefault();
    if (flying) return;
    const href = e.currentTarget.getAttribute("href")!;
    router.prefetch(href);
    setFlying(true);
    timer.current = window.setTimeout(() => router.push(href), 650);
  }

  return (
    <FlightContext value={{ flying, flyTo }}>
      {children}
      {flying && <FlyingBird />}
    </FlightContext>
  );
}

export function useFlight() {
  return useContext(FlightContext)!;
}

export function Perch() {
  const { flying } = useFlight();
  return (
    <div className="pointer-events-none absolute -top-2 right-0 h-10 w-10" style={{ opacity: flying ? 0 : 1 }} aria-hidden="true">
      <PerchedBird />
    </div>
  );
}
