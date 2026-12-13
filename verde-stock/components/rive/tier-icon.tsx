"use client";

// Rive: real-time, state-machine-driven vector animation, played through
// @rive-app/react-canvas. The .riv binary itself can only be authored in
// the Rive editor, so this points at one of Rive's own public demo files
// to prove the runtime is wired correctly — replace src with your own
// exported .riv (and its state machine name) once you've designed the
// tier-icon animation at rive.app.
import { useRive } from "@rive-app/react-canvas";

const DEMO_RIVE_SRC = "https://cdn.rive.app/animations/vehicles.riv";

export function TierIcon({ className }: { className?: string }) {
  const { RiveComponent, rive } = useRive({
    src: DEMO_RIVE_SRC,
    autoplay: true,
    stateMachines: "bumpy",
    onLoadError: () => {},
  });

  if (!rive) {
    return <div className={`${className} rounded-full bg-gold/15`} />;
  }

  return <RiveComponent className={className} />;
}
