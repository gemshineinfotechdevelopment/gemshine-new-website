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

/** Mounts a WebGL canvas only while on screen, which also limits live GPU contexts. */
export default function Visual({ className = "", ...scene }: { className?: string } & Pick<SceneProps, "variant" | "icon">) {
  const [ref, near] = useNear<HTMLDivElement>("150px");
  const [ok, setOk] = useState(false);
  const [ready, setReady] = useState(false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const small = useMedia("(max-width: 767px)");
  useEffect(() => setOk(canUseWebGL()), []);
  useEffect(() => { if (!near) setReady(false); }, [near]);
  const fallback = <Fallback variant={scene.variant} />;
  return (
    <div ref={ref} aria-hidden className={className}>
      {!ready && fallback}
      {ok && near && (
        <Boundary fallback={fallback}>
          <Scene {...scene} reduced={reduced} small={small} onReady={() => setReady(true)} />
        </Boundary>
      )}
    </div>
  );
}
