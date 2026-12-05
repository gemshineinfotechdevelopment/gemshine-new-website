"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode } from "react";
import { Globe, Network, Particles, Shield, DataStreams, Firewall, Floor, Rings, Wave } from "./parts";
import ServiceIcon from "./ServiceIcon";
import type { ServiceKey } from "@/lib/site";

export type SceneProps = { variant: "hero" | "protect" | "cta" | "orbit" | "icon"; icon?: ServiceKey; reduced: boolean; small: boolean; onReady: () => void };

/** Camera drifts gently and follows the mouse for parallax. */
function Rig({ z, strength, still }: { z: number; strength: number; still: boolean }) {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const on = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);
  const intro = useRef(0);
  useFrame(({ camera, clock }, dt) => {
    if (still) { camera.position.set(0, 0, z); camera.lookAt(0, 0, 0); return; }
    intro.current = Math.min(1, intro.current + Math.min(dt, 0.05) / 2.2);
    const ease = 1 - Math.pow(1 - intro.current, 3);
    const t = clock.elapsedTime;
    const k = 1 - Math.pow(0.03, Math.min(dt, 0.05));
    camera.position.x += (mouse.current.x * strength + Math.sin(t * 0.18) * 0.18 - camera.position.x) * k;
    camera.position.y += (-mouse.current.y * strength * 0.7 + Math.cos(t * 0.23) * 0.12 - camera.position.y) * k;
    camera.position.z = z + (1 - ease) * 3.5;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/** Scales a composition so it always fits the canvas width. */
function Fit({ width, children }: { width: number; children: ReactNode }) {
  const vw = useThree((s) => s.viewport.width);
  return <group scale={Math.min(1, vw / width)}>{children}</group>;
}

function Ready({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => { if (!done.current) { done.current = true; onReady(); } });
  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#dff6ff" />
      <pointLight position={[-4, -1, 3]} intensity={40} color="#0066ff" />
      <pointLight position={[3, -3, -2]} intensity={30} color="#00e5ff" />
    </>
  );
}

export default function Scene({ variant, icon, reduced, small, onReady }: SceneProps) {
  const z = variant === "icon" ? 4.2 : 7;
  return (
    <Canvas
      camera={{ position: [0, 0, z], fov: 42 }}
      dpr={[1, small ? 1.4 : 1.75]}
      frameloop={reduced ? "demand" : "always"}
      shadows={variant === "protect" && !small ? "percentage" : false}
      gl={{ antialias: !small, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Ready onReady={onReady} />
      <Lights />
      {variant !== "icon" && <Rig z={z} strength={variant === "cta" ? 0.8 : 0.55} still={reduced} />}
      {variant === "hero" && (
        <>
          <Fit width={5.8}>
            <Globe radius={2.05} dots={small ? 1400 : 2800} />
            <Network radius={2.07} count={small ? 9 : 18} />
            <Shield scale={0.92} position={[0, -0.05, 2.15]} />
            <Rings radius={2.65} />
          </Fit>
          <Particles count={small ? 250 : 700} spread={14} />
          {!small && <DataStreams count={26} />}
          <Floor />
        </>
      )}
      {variant === "protect" && (
        <>
          <Fit width={small ? 3.5 : 11}>
            <group position={small ? [0, 0, -1] : [-3.1, 0.1, -0.6]}>
              <Globe radius={1.45} dots={1600} />
              <Network radius={1.47} count={10} />
            </group>
            <Shield scale={1.12} position={[0, 0.1, 1.2]} castShadow />
            <group position={[small ? 0 : 3.1, 0, -0.5]} visible={!small}><Firewall /></group>
            <Rings radius={2.15} />
            <mesh rotation-x={-Math.PI / 2} position-y={-2.15} receiveShadow>
              <circleGeometry args={[4.5, 64]} />
              <meshStandardMaterial color="#06173a" roughness={0.45} metalness={0.5} transparent opacity={0.65} />
            </mesh>
            <spotLight position={[1, 6, 5]} angle={0.5} penumbra={1} intensity={120} color="#8fe9ff" castShadow />
          </Fit>
          <DataStreams count={small ? 18 : 55} />
          <Particles count={small ? 150 : 450} spread={15} />
          <Floor />
        </>
      )}
      {variant === "orbit" && (<><Fit width={5.4}><Rings radius={2.35} /><Network radius={2.1} count={7} /></Fit><Particles count={200} spread={8} /></>)}
      {variant === "cta" && <Wave cols={small ? 60 : 130} rows={small ? 30 : 46} />}
      {variant === "icon" && icon && <ServiceIcon kind={icon} />}
    </Canvas>
  );
}
