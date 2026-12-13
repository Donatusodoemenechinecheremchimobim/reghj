"use client";

// PixiJS: an animated, continuously-updating sparkline rendered to its own
// WebGL/Canvas-backed Application — a genuinely 2D-renderer job, distinct
// from the 3D scenes elsewhere, which is why it's the pick for live data.
import { useEffect, useRef } from "react";

export function SparkChart({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let destroyed = false;
    let app: any;

    (async () => {
      const PIXI = await import("pixi.js");
      const container = containerRef.current;
      if (!container) return;

      app = new PIXI.Application();
      await app.init({ resizeTo: container, antialias: true, backgroundAlpha: 0 });
      if (destroyed) {
        app.destroy(true);
        return;
      }
      container.appendChild(app.canvas);

      const line = new PIXI.Graphics();
      const fill = new PIXI.Graphics();
      app.stage.addChild(fill, line);

      const points = 72;
      let data = new Array(points).fill(0).map((_, i) => 50 + Math.sin(i * 0.3) * 6);
      let phase = 0;

      app.ticker.add(() => {
        phase += 0.01;
        data.shift();
        const prev = data[data.length - 1] ?? 50;
        const next = Math.max(20, Math.min(80, prev + (Math.sin(phase * 7) * 1.4 + (Math.random() - 0.45) * 2.6)));
        data.push(next);

        const w = app.renderer.width;
        const h = app.renderer.height;
        const pad = 10;
        const min = Math.min(...data);
        const max = Math.max(...data);

        line.clear();
        fill.clear();

        const toXY = (i: number, v: number) => {
          const x = pad + ((w - pad * 2) * i) / (points - 1);
          const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
          return [x, y];
        };

        fill.moveTo(...(toXY(0, data[0]) as [number, number]));
        data.forEach((v, i) => fill.lineTo(...(toXY(i, v) as [number, number])));
        fill.lineTo(w - pad, h - pad);
        fill.lineTo(pad, h - pad);
        fill.closePath();
        fill.fill({ color: 0xc9a961, alpha: 0.12 });

        line.moveTo(...(toXY(0, data[0]) as [number, number]));
        data.forEach((v, i) => line.lineTo(...(toXY(i, v) as [number, number])));
        line.stroke({ width: 1.6, color: 0xc9a961 });
      });
    })();

    return () => {
      destroyed = true;
      if (app) app.destroy(true);
    };
  }, []);

  return <div ref={containerRef} className={className} />;
}
