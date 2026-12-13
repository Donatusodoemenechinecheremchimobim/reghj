"use client";

import dynamic from "next/dynamic";
import { SpotlightCard } from "@/components/fancy/spotlight-card";
import { TextReveal } from "@/components/fancy/text-reveal";

const OglField = dynamic(() => import("@/components/ogl/ogl-field").then((m) => m.OglField), { ssr: false });

const rows = [
  {
    num: "01",
    title: "Capital preservation first",
    body: "We size positions to survive being wrong before we size them to be right.",
  },
  {
    num: "02",
    title: "Concentration over diversification",
    body: "Twelve to eighteen holdings, researched to the point of discomfort, held for years.",
  },
  {
    num: "03",
    title: "Transparent, direct reporting",
    body: "Monthly letters written by the people who make the decisions, not a marketing desk.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="py-36">
      <div className="container">
        <div className="max-w-xl mb-20">
          <div className="text-sm text-sage mb-4 flex items-center gap-3">
            <span className="w-7 h-px bg-gold-dim" /> Methodology
          </div>
          <TextReveal text="Three disciplines, one portfolio." className="font-display text-4xl md:text-5xl" />
          <p className="mt-5 text-muted-foreground max-w-md">
            Every allocation passes through the same lens, regardless of asset class or market
            cycle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <SpotlightCard className="aspect-[4/5]">
            <OglField className="absolute inset-0" />
          </SpotlightCard>

          <div className="flex flex-col">
            {rows.map((r, i) => (
              <div key={r.num} className={`flex gap-7 py-7 ${i !== rows.length - 1 ? "border-b border-border" : ""} ${i === 0 ? "pt-0" : ""}`}>
                <div className="font-display italic text-gold-dim text-lg min-w-[34px]">{r.num}</div>
                <div>
                  <h3 className="font-display text-xl mb-2">{r.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
