"use client";

import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";

const VaultScene = dynamic(() => import("@/components/babylon/vault-scene").then((m) => m.VaultScene), { ssr: false });
const TierIcon = dynamic(() => import("@/components/rive/tier-icon").then((m) => m.TierIcon), { ssr: false });

export function Access() {
  return (
    <section id="access" className="py-36">
      <div className="container">
        <div className="max-w-xl mb-20">
          <div className="text-sm text-sage mb-4 flex items-center gap-3">
            <span className="w-7 h-px bg-gold-dim" /> Access
          </div>
          <h2 className="font-display text-4xl md:text-5xl">Three ways to allocate.</h2>
          <p className="mt-5 text-muted-foreground max-w-md">
            Each mandate is managed pari passu — no client receives preferential execution.
          </p>
        </div>

        <div className="grid md:grid-cols-3 border border-border divide-y md:divide-y-0 md:divide-x divide-border">
          <div className="p-10 flex flex-col">
            <h3 className="font-display text-2xl mb-1">Founders</h3>
            <p className="text-sm text-muted-foreground mb-8">For direct, single-strategy exposure</p>
            <div className="font-display text-3xl text-gold mb-8">
              $250k <span className="text-sm text-muted-foreground font-sans">minimum</span>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground mb-10 flex-1">
              <li>— Core long-only equity mandate</li>
              <li>— Quarterly reporting</li>
              <li>— Annual investor letter</li>
            </ul>
            <Button variant="ghost" asChild><a href="#contact">Enquire</a></Button>
          </div>

          <div className="relative p-10 flex flex-col bg-muted/40 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 opacity-70">
              <VaultScene className="w-full h-full" />
            </div>
            <h3 className="font-display text-2xl mb-1">Partners</h3>
            <p className="text-sm text-muted-foreground mb-8">Our primary mandate for families</p>
            <div className="font-display text-3xl text-gold mb-8">
              $1M <span className="text-sm text-muted-foreground font-sans">minimum</span>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground mb-10 flex-1 relative z-10">
              <li className="flex items-center gap-2"><TierIcon className="w-4 h-4" /> Full concentrated portfolio access</li>
              <li>— Monthly reporting + direct line to PM</li>
              <li>— Co-investment rights in private deals</li>
              <li>— Dedicated relationship lead</li>
            </ul>
            <Button asChild><a href="#contact">Request access</a></Button>
          </div>

          <div className="p-10 flex flex-col">
            <h3 className="font-display text-2xl mb-1">Institutional</h3>
            <p className="text-sm text-muted-foreground mb-8">For endowments &amp; family offices</p>
            <div className="font-display text-3xl text-gold mb-8">Bespoke</div>
            <ul className="space-y-3 text-sm text-muted-foreground mb-10 flex-1">
              <li>— Custom mandate construction</li>
              <li>— Separately managed account</li>
              <li>— Board-level reporting</li>
            </ul>
            <Button variant="ghost" asChild><a href="#contact">Speak to us</a></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
