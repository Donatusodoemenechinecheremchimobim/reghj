"use client";

// Theatre.js, wired via @theatre/r3f. In development the Studio panel is
// enabled so you can visually scrub and keyframe the camera dolly/rotation
// by hand (click the Theatre.js icon, bottom-right). Export your sequence
// via Studio's "Export project state" and drop the JSON in
// lib/theatre-state.json, then pass it as `state` to getProject() below to
// ship the authored animation to production.
import { useEffect, useRef } from "react";
import { getProject } from "@theatre/core";
import { SheetProvider, PerspectiveCamera, editable as e } from "@theatre/r3f";
import { Canvas } from "@react-three/fiber";
import { ParticleGlobeContents } from "./particle-globe-contents";

let studioInitialized = false;
async function initStudio() {
  if (studioInitialized || process.env.NODE_ENV !== "development") return;
  studioInitialized = true;
  const studio = (await import("@theatre/studio")).default;
  const extension = (await import("@theatre/r3f/dist/extension")).default;
  studio.initialize();
  studio.extend(extension);
}

const project = getProject("Verde Stock");
const sheet = project.sheet("Hero Sequence");

export function TheatreHeroRig({ className }: { className?: string }) {
  const played = useRef(false);

  useEffect(() => {
    initStudio();
    project.ready.then(() => {
      if (!played.current) {
        played.current = true;
        sheet.sequence.play({ iterationCount: 1 });
      }
    });
  }, []);

  return (
    <div className={className}>
      <Canvas dpr={[1, 1.8]} gl={{ alpha: true, antialias: true }}>
        <SheetProvider sheet={sheet}>
          <PerspectiveCamera theatreKey="Camera" makeDefault position={[0, 0, 5.2]} fov={45} />
          <e.group theatreKey="Globe Rig">
            <ParticleGlobeContents />
          </e.group>
        </SheetProvider>
      </Canvas>
    </div>
  );
}
