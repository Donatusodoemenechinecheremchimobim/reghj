"use client";

// Shared scene graph (shader material, point sphere, glow core, rings) used
// both standalone (particle-globe.tsx) and inside the Theatre.js-driven
// rig (theatre-hero-rig.tsx), so the custom GLSL lives in exactly one place.
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Built directly as a THREE.ShaderMaterial (rather than via JSX intrinsic
// registration) so there's no fragile global JSX-namespace augmentation to
// keep in sync across @react-three/fiber versions — just attach it with
// <primitive attach="material" object={material} />.
function useGlowMaterial() {
  return useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color("#c9a961") } },
        vertexShader: `
          varying vec3 vNormal;
          void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform vec3 uColor;
          varying vec3 vNormal;
          void main() {
            float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 2.2);
            float pulse = 0.85 + 0.15 * sin(uTime * 0.6);
            gl_FragColor = vec4(uColor * fresnel * pulse, fresnel * 0.9);
          }
        `,
      }),
    []
  );
}

function PointSphere() {
  const ref = useRef<THREE.Points>(null);
  const count = 2600;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const radius = 1.9;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      arr[i * 3] = radius * Math.cos(theta) * Math.sin(phi);
      arr[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
      arr[i * 3 + 2] = radius * Math.cos(phi);
    }
    return arr;
  }, []);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.08;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#c9a961" size={0.018} transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

function GlowCore() {
  const material = useGlowMaterial();
  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime;
  });
  return (
    <mesh>
      <icosahedronGeometry args={[1.25, 4]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Rings() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.03;
  });
  return (
    <group ref={group}>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2.4 + i * 0.25, i * 0.4, 0]}>
          <torusGeometry args={[2.4 + i * 0.22, 0.004, 8, 120]} />
          <meshBasicMaterial color="#c9a961" transparent opacity={0.22 - i * 0.05} />
        </mesh>
      ))}
    </group>
  );
}

export function ParticleGlobeContents() {
  return (
    <>
      <PointSphere />
      <GlowCore />
      <Rings />
    </>
  );
}
