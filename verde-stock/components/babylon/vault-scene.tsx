"use client";

// Babylon.js: a second, independent 3D engine from Three.js, deliberately
// scoped to one self-contained moment (a slowly rotating gold ingot stack
// inside the featured pricing card) so the two engines never compete for
// the same GPU budget on screen at once.
import { useEffect, useRef } from "react";

export function VaultScene({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const resizeHandlerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    let engine: any;
    let disposed = false;

    (async () => {
      const BABYLON = await import("@babylonjs/core");
      const canvas = canvasRef.current;
      if (!canvas) return;

      engine = new BABYLON.Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true, alpha: true });
      const scene = new BABYLON.Scene(engine);
      scene.clearColor = new BABYLON.Color4(0, 0, 0, 0);

      const camera = new BABYLON.ArcRotateCamera(
        "cam",
        Math.PI / 2.6,
        Math.PI / 2.4,
        5.2,
        BABYLON.Vector3.Zero(),
        scene
      );
      camera.attachControl(canvas, false);
      camera.inputs.clear();

      const key = new BABYLON.DirectionalLight("key", new BABYLON.Vector3(-1, -2, -1), scene);
      key.intensity = 1.4;
      const rim = new BABYLON.HemisphericLight("rim", new BABYLON.Vector3(0, 1, 0), scene);
      rim.intensity = 0.5;
      rim.diffuse = new BABYLON.Color3(0.5, 0.65, 0.55);

      const gold = new BABYLON.PBRMaterial("gold", scene);
      gold.albedoColor = new BABYLON.Color3(0.79, 0.66, 0.38);
      gold.metallic = 0.9;
      gold.roughness = 0.28;

      const group = new BABYLON.TransformNode("group", scene);
      const positions = [
        [0, -0.55, 0],
        [0, 0, 0],
        [0.1, 0.55, -0.05],
      ];
      positions.forEach(([x, y, z], i) => {
        const ingot = BABYLON.MeshBuilder.CreateBox(`ingot${i}`, { width: 1.6, height: 0.42, depth: 0.9 }, scene);
        ingot.position.set(x, y, z);
        ingot.rotation.y = i * 0.08;
        ingot.material = gold;
        ingot.parent = group;
      });

      engine.runRenderLoop(() => {
        if (disposed) return;
        group.rotation.y += 0.004;
        scene.render();
      });

      const resize = () => engine.resize();
      window.addEventListener("resize", resize);
      resizeHandlerRef.current = resize;
    })();

    return () => {
      disposed = true;
      if (resizeHandlerRef.current) window.removeEventListener("resize", resizeHandlerRef.current);
      if (engine) engine.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} />;
}
