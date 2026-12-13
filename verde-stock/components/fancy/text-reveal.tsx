"use client";

// React-Bits-style line-by-line text reveal driven by GSAP + ScrollTrigger.
// Splits children's text nodes into spans at runtime (no SplitText plugin
// required) and animates them in as a masked clip-path wipe.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function TextReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = text.split(" ");
    el.innerHTML = words
      .map(
        (w) =>
          `<span class="inline-block overflow-hidden"><span class="inline-block translate-y-[110%] will-change-transform">${w}&nbsp;</span></span>`
      )
      .join("");
    const spans = el.querySelectorAll("span > span");
    const ctx = gsap.context(() => {
      gsap.to(spans, {
        y: "0%",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.03,
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    }, el);
    return () => ctx.revert();
  }, [text]);

  return <div ref={ref} className={className} />;
}
