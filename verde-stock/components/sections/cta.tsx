"use client";

import dynamic from "next/dynamic";
import { MagneticButton } from "@/components/fancy/magnetic-button";

const NoiseField = dynamic(() => import("@/components/p5/noise-field").then((m) => m.NoiseField), { ssr: false });
const SplineVault = dynamic(() => import("@/components/spline/spline-vault").then((m) => m.SplineVault), { ssr: false });

export function Cta() {
  return (
    <section id="contact" className="relative py-40 overflow-hidden border-t border-border">
      <NoiseField className="absolute inset-0" />
      <div className="container relative text-center">
        <div className="text-sm text-sage mb-6">By invitation and application</div>
        <h2 className="font-display text-4xl md:text-6xl max-w-2xl mx-auto">
          Capacity is limited.
          <br />
          Conversations start quietly.
        </h2>
        <div className="mt-12 flex justify-center">
          <MagneticButton href="mailto:partners@verdestock.com">partners@verdestock.com</MagneticButton>
        </div>
        <div className="mt-20 h-64 max-w-xl mx-auto">
          <SplineVault className="w-full h-full" />
        </div>
      </div>
    </section>
  );
}
