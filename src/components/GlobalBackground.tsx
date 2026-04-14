"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls, Sparkles, Sphere, Stars } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import type { Group, Vector3Tuple } from "three";

function createNetworkPoints(count: number, radius: number): Vector3Tuple[] {
  const points: Vector3Tuple[] = [];
  for (let i = 0; i < count; i += 1) {
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    points.push([
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi),
      radius * Math.cos(phi),
    ]);
  }
  return points;
}

function NetworkGlobe() {
  const g = useRef<Group>(null);
  const nodes = useMemo(() => createNetworkPoints(34, 1.7), []);
  const links = useMemo(
    () =>
      nodes.flatMap((p, i) => {
        if (i % 4 === 0 && nodes[i + 3]) return [[p, nodes[i + 3]]];
        if (i % 5 === 0 && nodes[i + 7]) return [[p, nodes[i + 7]]];
        return [];
      }),
    [nodes],
  );

  useFrame((state, delta) => {
    if (!g.current) return;
    g.current.rotation.y += delta * 0.18;
    g.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.14;
  });

  return (
    <group ref={g}>
      <Sphere args={[1.75, 38, 38]}>
        <meshStandardMaterial color="#09203f" emissive="#1e3a8a" emissiveIntensity={0.22} transparent opacity={0.14} wireframe />
      </Sphere>
      {nodes.map((pos, i) => (
        <mesh key={`node-${i}`} position={pos}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshStandardMaterial color={i % 2 ? "#67e8f9" : "#e879f9"} emissive={i % 2 ? "#0e7490" : "#86198f"} emissiveIntensity={0.95} />
        </mesh>
      ))}
      {links.map((line, i) => (
        <Line key={`link-${i}`} points={line} color={i % 2 ? "#22d3ee" : "#c026d3"} lineWidth={0.6} transparent opacity={0.42} />
      ))}
    </group>
  );
}

function DataPackets() {
  const packetGroup = useRef<Group>(null);
  const packetPaths = useMemo(
    () =>
      Array.from({ length: 11 }, (_, i) => ({
        radius: 2.25 + (i % 3) * 0.25,
        speed: 0.22 + i * 0.03,
        offset: i * 0.42,
        tilt: i % 2 ? 0.4 : -0.35,
      })),
    [],
  );

  useFrame((state) => {
    if (!packetGroup.current) return;
    const t = state.clock.elapsedTime;
    packetGroup.current.children.forEach((child, i) => {
      const cfg = packetPaths[i];
      const a = t * cfg.speed + cfg.offset;
      child.position.x = Math.cos(a) * cfg.radius;
      child.position.z = Math.sin(a) * cfg.radius;
      child.position.y = Math.sin(a * 1.8) * cfg.tilt;
    });
  });

  return (
    <group ref={packetGroup}>
      {packetPaths.map((cfg, i) => (
        <mesh key={`packet-${i}`}>
          <sphereGeometry args={[0.05 + (i % 3) * 0.01, 10, 10]} />
          <meshStandardMaterial color={i % 2 ? "#22d3ee" : "#f472b6"} emissive={i % 2 ? "#164e63" : "#831843"} emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.28} />
      <pointLight position={[4, 3, 5]} intensity={24} color="#22d3ee" />
      <pointLight position={[-4, -2, 4]} intensity={18} color="#d946ef" />
      <Sphere args={[5.2, 32, 32]} position={[0, 0, -5]}>
        <meshBasicMaterial color="#312e81" transparent opacity={0.12} />
      </Sphere>
      <Stars radius={95} depth={66} count={3000} factor={4.5} saturation={0} fade speed={2.6} />
      <Sparkles count={160} scale={15} size={2.3} speed={0.8} opacity={0.4} color="#67e8f9" />
      <Sparkles count={120} scale={13} size={1.7} speed={1} opacity={0.3} color="#f0abfc" position={[1.5, 0.6, -1.4]} />
      <NetworkGlobe />
      <DataPackets />
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.15} enablePan={false} maxPolarAngle={Math.PI / 1.85} minPolarAngle={Math.PI / 3.2} />
    </>
  );
}

export function GlobalBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div className="aurora-bg absolute inset-0" />
      <div className="grid-overlay absolute inset-0 opacity-[0.2]" />
      <div className="cyber-rain absolute inset-0" />
      <div className="noise-overlay absolute inset-0" />
      <Canvas
        className="h-full w-full"
        camera={{ position: [0, 0, 5.2], fov: 52 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
