"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#approach", label: "Approach" },
  { href: "#performance", label: "Performance" },
  { href: "#access", label: "Access" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 md:px-10 py-6 transition-colors duration-500 ${
        scrolled ? "backdrop-blur-md bg-background/70 border-b border-border" : ""
      }`}
    >
      <a href="#top" className="flex items-center gap-2 font-display text-lg tracking-tight">
        <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_hsl(var(--gold))]" />
        Verde Stock
      </a>
      <div className="hidden md:flex gap-10 text-sm text-muted-foreground">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hover:text-gold transition-colors">
            {l.label}
          </a>
        ))}
      </div>
      <Button variant="outline" size="sm" asChild>
        <a href="#access">Request Access</a>
      </Button>
    </motion.nav>
  );
}
