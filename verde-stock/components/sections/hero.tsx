"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { MagneticButton } from "@/components/fancy/magnetic-button";

const TheatreHeroRig = dynamic(
  () => import("@/components/three/theatre-hero-rig").then((m) => m.TheatreHeroRig),
  { ssr: false }
);

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 1.1, delay: 0.15, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <TheatreHeroRig className="absolute inset-y-0 right-[-6vw] w-full md:w-[62%] h-full opacity-80 pointer-events-none" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,hsl(var(--gold)/0.08),transparent_60%)]" />

      <div className="container relative z-10">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-3 text-sm text-sage mb-6"
          >
            <span className="w-7 h-px bg-gold-dim" />
            Private Capital, Since 2014
          </motion.div>

          <h1 ref={headlineRef} className="font-display text-5xl md:text-7xl leading-[1.03]">
            Where disciplined
            <br />
            capital finds <em className="italic text-gold not-italic font-display font-normal" style={{ fontStyle: "italic" }}>quiet</em>
            <br />
            compounding.
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9 }}
            className="mt-7 text-lg text-muted-foreground max-w-md leading-relaxed"
          >
            Verde Stock manages concentrated public and private equity positions for a small
            number of families and institutions, built on a single conviction: patience
            outperforms noise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.9 }}
            className="mt-10 flex items-center gap-6"
          >
            <MagneticButton href="#access">Request Access</MagneticButton>
            <a href="#approach" className="text-sm text-muted-foreground border-b border-border pb-1 hover:text-foreground hover:border-foreground transition-colors">
              Our approach
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
