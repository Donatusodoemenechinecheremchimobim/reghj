"use client";

// Lottie: plays a hand-authored, locally-bundled animation (no external
// fetch) via lottie-react — a pulsing gold ring behind the testimonial.
import Lottie from "lottie-react";
import pulseRing from "@/public/lottie/pulse-ring.json";

export function QuoteMark({ className }: { className?: string }) {
  return <Lottie animationData={pulseRing} loop className={className} />;
}
