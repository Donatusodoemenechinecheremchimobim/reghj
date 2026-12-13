# Verde Stock

A Next.js 14 (App Router, TypeScript, Tailwind) luxury trading/investment site.
Every library you asked for is a real npm dependency, wired into a section where
it actually earns its place — nothing is stacked in just to tick a box.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Build for production with `npm run build && npm start`.

## Where each library lives

| Library | Where | Why there |
|---|---|---|
| **Three.js** + **React Three Fiber** | `components/three/*` — hero globe | Core 3D scene graph |
| **Shaders / WebGL** | `particle-globe-contents.tsx` `GlowMaterial` | Hand-written GLSL fresnel glow, not a stock material |
| **Theatre.js** (`@theatre/core`, `@theatre/studio`, `@theatre/r3f`) | `theatre-hero-rig.tsx` | Drives the hero camera sequence — **open `npm run dev` and click the Theatre.js icon bottom-right to scrub/keyframe the dolly yourself**, then export state (see below) |
| **OGL** | `components/ogl/ogl-field.tsx` | Lightweight animated gradient behind the Approach visual, independent of the Three.js scene graph |
| **PixiJS** | `components/pixi/spark-chart.tsx` | Live-updating sparkline in the Performance section |
| **Babylon.js** | `components/babylon/vault-scene.tsx` | Rotating gold ingot stack inside the featured pricing card — a second 3D engine, scoped to one moment so it never competes with Three.js for GPU |
| **Spline** | `components/spline/spline-vault.tsx` | Embeds a scene by URL — see setup below, it can't be generated from code |
| **Rive** | `components/rive/tier-icon.tsx` | Runtime wired to a public Rive demo file; swap in your own `.riv` |
| **Lottie** | `components/lottie/quote-mark.tsx` + `public/lottie/pulse-ring.json` | Hand-authored JSON, no external fetch |
| **p5.js** | `components/p5/noise-field.tsx` | Generative flow-field behind the closing CTA |
| **GSAP** (+ ScrollTrigger) | `smooth-scroll-provider.tsx`, `text-reveal.tsx`, `hero.tsx` | Scroll sync + line-by-line text reveals |
| **Lenis** | `smooth-scroll-provider.tsx` | Smooth scroll, ticked by GSAP's ticker |
| **Motion** (`motion/react`, formerly Framer Motion) | `navbar.tsx`, `magnetic-button.tsx`, `spotlight-card.tsx` | Springs, cursor-follow, entrance transitions |
| **Anime.js** | `number-ticker.tsx` | Eases the stat counters |
| **shadcn/ui** | `components/ui/*` | Button, Card, Badge, Separator — standard shadcn primitives, `components.json` included so `npx shadcn add <component>` works for more |
| **Aceternity UI / Magic UI / React Bits** | `components/fancy/*` | These are copy-paste registries, not npm packages — hand-recreated in their visual language (spotlight card, marquee, magnetic button, number ticker) so there's no fake dependency pretending to be real |

## Two things you need to finish by hand

**1. Theatre.js camera sequence.** Theatre.js keyframes are authored visually, not
generated. Run `npm run dev`, open the Studio panel (bottom-right icon), scrub the
timeline and set keyframes on the `Camera` and `Globe Rig` objects. When you're
happy, use Studio's export (the down-arrow / "Export project state" button) and
save the JSON as `lib/theatre-state.json`, then pass it in:

```ts
// theatre-hero-rig.tsx
import state from "@/lib/theatre-state.json";
const project = getProject("Verde Stock", { state });
```

**2. Spline scene.** Build a scene at spline.design, export its public URL, and set:

```bash
cp .env.local.example .env.local
# then edit .env.local
NEXT_PUBLIC_SPLINE_SCENE_URL=https://prod.spline.design/your-scene/scene.splinecode
```

Until you do, the CTA section shows a clean static fallback instead of a broken embed.

## Design tokens

Palette, type (Fraunces + Inter) and spacing live in `app/globals.css` (CSS custom
properties) and `tailwind.config.ts`. Change the HSL values in `:root` to re-theme
everything at once.

## Notes

- Every heavy client-only visual (Three/Theatre/OGL/Pixi/Babylon/Spline/p5) is
  loaded with `next/dynamic(..., { ssr: false })` so the server build stays clean.
- `prefers-reduced-motion` is respected globally in `globals.css`.
- Dependency versions are pinned in `package.json`; bump with care, especially
  `three` / `@react-three/fiber` / `@react-three/drei`, which move together.
