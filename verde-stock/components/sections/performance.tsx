"use client";

import dynamic from "next/dynamic";
import { NumberTicker } from "@/components/fancy/number-ticker";

const SparkChart = dynamic(() => import("@/components/pixi/spark-chart").then((m) => m.SparkChart), { ssr: false });

const stats = [
  { value: 18.4, decimals: 1, suffix: "%", label: "Annualized net return, 10yr" },
  { value: 340, prefix: "$", suffix: "M", label: "Assets under management" },
  { value: 15, label: "Average holding (positions)" },
  { value: 11, suffix: "yr", label: "Average client tenure" },
];

export function Performance() {
  return (
    <section id="performance" className="border-y border-border bg-muted/40">
      <div className="container py-0">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border -mx-6 md:mx-0">
          {stats.map((s) => (
            <div key={s.label} className="px-7 md:px-10 py-14">
              <div className="font-display text-4xl md:text-5xl text-gold">
                <NumberTicker value={s.value} decimals={s.decimals ?? 0} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="container py-14">
        <div className="border border-border bg-card h-56 relative overflow-hidden">
          <SparkChart className="absolute inset-0" />
          <div className="absolute top-4 left-5 text-xs text-muted-foreground tracking-wide">
            Portfolio NAV, live illustrative feed
          </div>
        </div>
      </div>
    </section>
  );
}
