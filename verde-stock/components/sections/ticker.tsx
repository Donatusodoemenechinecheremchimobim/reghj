import { Marquee } from "@/components/fancy/marquee";

const symbols: [string, string, "up" | "down", string][] = [
  ["VRDE", "412.80", "up", "+1.2%"],
  ["NVRA", "98.14", "down", "-0.4%"],
  ["ATLX", "1,204.50", "up", "+0.8%"],
  ["BRNZ", "56.22", "up", "+2.1%"],
  ["QTNM", "780.90", "down", "-1.1%"],
  ["HLMX", "214.05", "up", "+0.3%"],
  ["FRST", "63.40", "down", "-0.6%"],
  ["SLTC", "1,890.00", "up", "+1.7%"],
];

export function Ticker() {
  return (
    <div className="border-y border-border bg-card relative z-10">
      <Marquee>
        {symbols.map(([t, p, dir, chg]) => (
          <div key={t} className="flex items-baseline gap-2 text-sm text-muted-foreground whitespace-nowrap">
            <b className="font-display text-foreground">{t}</b>
            <span>{p}</span>
            <span className={dir === "up" ? "text-sage" : "text-destructive"}>{chg}</span>
          </div>
        ))}
      </Marquee>
    </div>
  );
}
