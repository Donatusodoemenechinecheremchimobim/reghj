"use client";

// Magic-UI-style NumberTicker, but counted with Anime.js instead of Motion
// so Anime.js has a genuine, distinct job in the app (easing a plain JS
// number up while React only re-renders on each tick).
import { useEffect, useRef, useState } from "react";
import anime from "animejs";

export function NumberTicker({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const obj = { v: 0 };
          anime({
            targets: obj,
            v: value,
            duration: 1800,
            easing: "easeOutExpo",
            update: () => setDisplay(obj.v),
          });
        }
      },
      { threshold: 0.6 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}
