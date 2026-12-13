"use client";

// OGL: a minimal WebGL library, used here instead of Three.js so it has a
// genuine, distinct job — a single animated full-screen gradient quad with
// its own hand-written GLSL. No scene graph overhead needed for this.
import { useEffect, useRef } from "react";

export function OglField({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let cleanup = () => {};
    (async () => {
      const { Renderer, Program, Mesh, Triangle } = await import("ogl");
      const container = containerRef.current;
      if (!container) return;

      const renderer = new Renderer({ alpha: true, dpr: Math.min(window.devicePixelRatio, 1.8) });
      const gl = renderer.gl;
      container.appendChild(gl.canvas);
      gl.canvas.style.width = "100%";
      gl.canvas.style.height = "100%";

      function resize() {
        renderer.setSize(container!.clientWidth, container!.clientHeight);
      }
      resize();
      window.addEventListener("resize", resize);

      const geometry = new Triangle(gl);
      const program = new Program(gl, {
        vertex: `
          attribute vec2 uv;
          attribute vec2 position;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 0.0, 1.0);
          }
        `,
        fragment: `
          precision highp float;
          varying vec2 vUv;
          uniform float uTime;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float noise(vec2 p){
            vec2 i = floor(p); vec2 f = fract(p);
            float a = hash(i), b = hash(i + vec2(1.0,0.0));
            float c = hash(i + vec2(0.0,1.0)), d = hash(i + vec2(1.0,1.0));
            vec2 u = f*f*(3.0-2.0*f);
            return mix(a,b,u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
          }
          void main() {
            vec2 uv = vUv;
            float n = noise(uv * 3.0 + vec2(uTime * 0.03, uTime * 0.02));
            vec3 base = vec3(0.043, 0.094, 0.067);
            vec3 gold = vec3(0.788, 0.663, 0.380);
            float glow = smoothstep(0.35, 0.95, n) * (0.5 + 0.5 * sin(uTime * 0.15));
            vec3 color = mix(base, gold, glow * 0.35);
            float vign = smoothstep(1.0, 0.2, length(uv - 0.5));
            gl_FragColor = vec4(color, vign * 0.6);
          }
        `,
        uniforms: { uTime: { value: 0 } },
      });
      const mesh = new Mesh(gl, { geometry, program });

      function update(t: number) {
        program.uniforms.uTime.value = t * 0.001;
        renderer.render({ scene: mesh });
        raf = requestAnimationFrame(update);
      }
      raf = requestAnimationFrame(update);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        container.removeChild(gl.canvas);
      };
    })();

    return () => cleanup();
  }, []);

  return <div ref={containerRef} className={className} />;
}
