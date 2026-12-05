"use client";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { Shield } from "./parts";
import type { ServiceKey } from "@/lib/site";

const Solid = () => <meshStandardMaterial color="#0a6cff" metalness={0.65} roughness={0.25} emissive="#0038a0" emissiveIntensity={0.6} />;
const Light = () => <meshStandardMaterial color="#baf8ff" emissive="#00e5ff" emissiveIntensity={0.9} />;
type V = [number, number, number];
const Box = ({ s, p, light }: { s: V; p: V; light?: boolean }) => <mesh position={p}><boxGeometry args={s} />{light ? <Light /> : <Solid />}</mesh>;

function Spin({ children, speed = 1 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => { if (ref.current) { ref.current.rotation.y = Math.sin(clock.elapsedTime * 0.8 * speed) * 0.6; ref.current.position.y = Math.sin(clock.elapsedTime * 1.4) * 0.05; } });
  return <group ref={ref} rotation={[0, -0.4, 0]}>{children}</group>;
}

/** Browser window with layered panels. */
function Web() {
  return (<Spin>
    <Box s={[2.3, 1.6, 0.14]} p={[0, 0, -0.12]} />
    <Box s={[2.3, 0.07, 0.04]} p={[0, 0.48, 0]} light />
    {[-0.95, -0.76, -0.57].map((x) => <mesh key={x} position={[x, 0.64, 0]}><sphereGeometry args={[0.06, 12, 12]} /><Light /></mesh>)}
    <Box s={[0.85, 0.72, 0.14]} p={[-0.52, -0.1, 0.18]} light />
    {[0.16, -0.1, -0.36].map((y, i) => <Box key={y} s={[0.85 - i * 0.18, 0.11, 0.12]} p={[0.55 - i * 0.09, y, 0.12]} />)}
  </Spin>);
}

/** Rising bars with a trend line. */
function Marketing() {
  const bars = useRef<THREE.Group>(null);
  const line = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-1, -0.15], [-0.35, 0.35], [0.2, 0.22], [1, 1.02]].map(([x, y]) => new THREE.Vector3(x, y, 0.35))), 40, 0.04, 8), []);
  useFrame(({ clock }) => bars.current?.children.forEach((b, i) => { const h = 1 + Math.sin(clock.elapsedTime * 1.6 + i) * 0.09; b.scale.y = h; b.position.y = -0.85 + ([0.5, 0.85, 1.1, 1.5][i] * h) / 2; }));
  return (<Spin>
    <group ref={bars}>{[0.5, 0.85, 1.1, 1.5].map((h, i) => <Box key={i} s={[0.34, h, 0.34]} p={[-0.78 + i * 0.52, -0.85 + h / 2, 0]} />)}</group>
    <mesh geometry={line}><Light /></mesh>
    <mesh position={[1, 1.02, 0.35]} rotation-z={-0.8}><coneGeometry args={[0.13, 0.28, 16]} /><Light /></mesh>
  </Spin>);
}

/** Certificate seal medallion. */
function Iso() {
  return (<Spin speed={1.15}>
    <group position-y={0.24}>
      <mesh rotation-x={Math.PI / 2}><cylinderGeometry args={[0.82, 0.82, 0.18, 24]} /><Solid /></mesh>
      <mesh position-z={0.12}><torusGeometry args={[0.6, 0.045, 10, 48]} /><Light /></mesh>
      <Box s={[0.3, 0.1, 0.1]} p={[-0.18, -0.07, 0.14]} light />
      <group position={[0.1, 0.02, 0.14]} rotation-z={0.85}><Box s={[0.58, 0.1, 0.1]} p={[0, 0, 0]} light /></group>
    </group>
    {[-1, 1].map((d) => <group key={d} position={[d * 0.34, -0.78, -0.08]} rotation-z={d * 0.3}><Box s={[0.3, 0.8, 0.07]} p={[0, 0, 0]} /></group>)}
  </Spin>);
}

/** Stack of documents. */
function Policy() {
  return (<Spin>
    {[2, 1, 0].map((i) => <group key={i} position={[i * 0.2 - 0.2, i * 0.14 - 0.14, -i * 0.3]}><Box s={[1.35, 1.75, 0.09]} p={[0, 0, 0]} /></group>)}
    <group position={[-0.2, -0.14, 0.07]}>{[0.5, 0.22, -0.06, -0.34].map((y, i) => <Box key={y} s={[i === 3 ? 0.55 : 0.95, 0.09, 0.05]} p={[i === 3 ? -0.2 : 0, y, 0]} light />)}</group>
  </Spin>);
}

export default function ServiceIcon({ kind }: { kind: ServiceKey }) {
  if (kind === "security") return <group><Shield scale={0.86} /></group>;
  if (kind === "web") return <Web />;
  if (kind === "marketing") return <Marketing />;
  if (kind === "iso") return <Iso />;
  return <Policy />;
}
