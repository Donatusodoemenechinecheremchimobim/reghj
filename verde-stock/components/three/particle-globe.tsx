"use client";

// Standalone, non-Theatre version of the globe (used if you want the
// effect somewhere without the sequencer attached).
import { Canvas } from "@react-three/fiber";
import { ParticleGlobeContents } from "./particle-globe-contents";

export function ParticleGlobe({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas dpr={[1, 1.8]} camera={{ position: [0, 0, 5.2], fov: 45 }} gl={{ alpha: true, antialias: true }}>
        <ParticleGlobeContents />
      </Canvas>
    </div>
  );
}
