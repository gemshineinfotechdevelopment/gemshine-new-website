"use client";
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { canUseWebGL, useMedia, useNear } from "@/lib/hooks";
import Fallback from "./Fallback";
import type { SceneProps } from "./three/Scene";

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

class Boundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

/** Mounts a WebGL canvas only while near screen (debounced across fast scroll jumps), and pre-warms the chunk when idle. */
export default function Visual({ className = "", ...scene }: { className?: string } & Pick<SceneProps, "variant" | "icon">) {
  const [ref, near] = useNear<HTMLDivElement>("100px");
  const [ok, setOk] = useState(false);
  const [settled, setSettled] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const small = useMedia("(max-width: 767px)");
  useEffect(() => {
    const can = canUseWebGL();
    setOk(can);
    if (!can) return;
    const preload = () => { void import("./three/Scene"); };
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(preload, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(preload, 400);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    if (!near) {
      setSettled(false);
      setReady(false);
      return;
    }
    const id = setTimeout(() => setSettled(true), scene.variant === "hero" ? 0 : 140);
    return () => clearTimeout(id);
  }, [near, scene.variant]);
  const fallback = <Fallback variant={scene.variant} icon={scene.icon} />;
  return (
    <div ref={ref} aria-hidden className={className}>
      {!ready && fallback}
      {ok && near && settled && (
        <Boundary fallback={fallback}>
          <Scene {...scene} reduced={reduced} small={small} onReady={() => setReady(true)} />
        </Boundary>
      )}
    </div>
  );
}
