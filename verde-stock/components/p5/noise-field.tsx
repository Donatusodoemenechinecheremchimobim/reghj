"use client";

// p5.js: an organic, generative flow-field of drifting particles used as
// the quiet backdrop behind the closing CTA. Loaded client-only since p5
// expects a real DOM/canvas.
import { useEffect, useRef } from "react";

export function NoiseField({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const p5 = (await import("p5")).default;
      if (cancelled || !containerRef.current) return;

      const sketch = (p: any) => {
        let particles: { x: number; y: number; life: number }[] = [];
        const count = 140;

        p.setup = () => {
          const c = p.createCanvas(containerRef.current!.clientWidth, containerRef.current!.clientHeight);
          c.parent(containerRef.current!);
          particles = new Array(count).fill(0).map(() => ({
            x: p.random(p.width),
            y: p.random(p.height),
            life: p.random(100, 300),
          }));
        };

        p.draw = () => {
          p.clear();
          p.noStroke();
          particles.forEach((pt) => {
            const angle = p.noise(pt.x * 0.003, pt.y * 0.003, p.frameCount * 0.0025) * Math.PI * 4;
            pt.x += Math.cos(angle) * 0.6;
            pt.y += Math.sin(angle) * 0.6;
            pt.life -= 1;
            if (pt.life <= 0 || pt.x < 0 || pt.x > p.width || pt.y < 0 || pt.y > p.height) {
              pt.x = p.random(p.width);
              pt.y = p.random(p.height);
              pt.life = p.random(100, 300);
            }
            p.fill(201, 169, 97, 55);
            p.circle(pt.x, pt.y, 1.6);
          });
        };

        p.windowResized = () => {
          if (containerRef.current) p.resizeCanvas(containerRef.current.clientWidth, containerRef.current.clientHeight);
        };
      };

      instanceRef.current = new p5(sketch);
    })();

    return () => {
      cancelled = true;
      instanceRef.current?.remove();
    };
  }, []);

  return <div ref={containerRef} className={className} />;
}
