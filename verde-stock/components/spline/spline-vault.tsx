"use client";

// Spline scenes are authored visually at spline.design, then published and
// embedded by URL — there's no scene to generate from code. Export yours
// via spline.design -> Export -> "Public URL" -> paste it as
// NEXT_PUBLIC_SPLINE_SCENE_URL in .env.local. Until you do, this renders a
// tasteful static fallback instead of guessing at a URL that won't resolve.
import dynamic from "next/dynamic";
import { useState } from "react";

const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false });

const SCENE_URL = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL;

export function SplineVault({ className }: { className?: string }) {
  const [errored, setErrored] = useState(false);

  if (!SCENE_URL || errored) {
    return (
      <div className={`${className} flex items-center justify-center border border-border bg-gradient-to-br from-card to-background`}>
        <div className="text-center px-6">
          <p className="font-display italic text-gold text-lg">Your Spline scene renders here</p>
          <p className="mt-2 text-xs text-muted-foreground max-w-[240px] mx-auto">
            Export a public scene URL from spline.design and set
            NEXT_PUBLIC_SPLINE_SCENE_URL in .env.local
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <Spline scene={SCENE_URL} onError={() => setErrored(true)} />
    </div>
  );
}
