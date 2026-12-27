"use client";

import Link from "next/link";
import { useRef } from "react";
import { useFlight } from "./FlightProvider";

interface Props { href: string; className: string; tilt?: boolean; children: React.ReactNode }

export function DoorLink({ href, className, tilt, children }: Props) {
  const { flyTo } = useFlight();
  const ref = useRef<HTMLAnchorElement>(null);

  function onMouseMove(e: React.MouseEvent) {
    const card = ref.current;
    if (!card || document.documentElement.dataset.motion === "quiet") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg) translateY(-4px)`;
  }

  return (
    <Link
      ref={ref}
      href={href}
      onClick={flyTo}
      onMouseMove={tilt ? onMouseMove : undefined}
      onMouseLeave={tilt ? () => { if (ref.current) ref.current.style.transform = ""; } : undefined}
      className={`group relative focus-visible:outline-warm-white ${className}`}
    >
      {children}
    </Link>
  );
}
