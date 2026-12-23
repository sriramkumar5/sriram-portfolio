"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

interface GoldSculptureProps {
  reducedMotion: boolean;
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const SATELLITE_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];

export function GoldSculpture({
  reducedMotion,
  isMobile,
  pointerRef,
  scrollProgressRef,
}: GoldSculptureProps) {
  const rootRef = useRef<Group>(null);
  const knotRef = useRef<Group>(null);
  const hexFrameRef = useRef<Group>(null);
  const orbitRef = useRef<Group>(null);

  const scaleBase = isMobile ? 0.78 : 0.98;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.45;
      const targetRotX = -pointerRef.current.y * 0.3;
      const scrollTilt = scrollProgressRef.current * 0.38;
      const scrollScale = scaleBase * (1 - scrollProgressRef.current * 0.14);

      rootRef.current.rotation.y +=
        (targetRotY - rootRef.current.rotation.y) * Math.min(dt * 4, 1);
      rootRef.current.rotation.x +=
        (targetRotX + scrollTilt - rootRef.current.rotation.x) *
        Math.min(dt * 4, 1);

      rootRef.current.position.y = reducedMotion
        ? 0
        : Math.sin(t * 0.85) * 0.12 - scrollProgressRef.current * 0.25;

      rootRef.current.scale.setScalar(scrollScale);
    }

    if (reducedMotion) return;

    if (knotRef.current) {
      knotRef.current.rotation.y += dt * 0.22;
      knotRef.current.rotation.x += dt * 0.1;
    }

    if (hexFrameRef.current) {
      hexFrameRef.current.rotation.z -= dt * 0.12;
      hexFrameRef.current.rotation.y += dt * 0.08;
    }

    if (orbitRef.current) {
      orbitRef.current.rotation.z += dt * 0.16;
    }
  });

  const knotSegments = isMobile ? 96 : 160;

  return (
    <group ref={rootRef} scale={scaleBase}>
      {/* Central sculpted metallic TorusKnot — Neural / Infinity Tech Core */}
      <group ref={knotRef}>
        <mesh>
          <torusKnotGeometry args={[0.92, 0.22, knotSegments, 24, 2, 3]} />
          <meshPhysicalMaterial
            color="#d4af37"
            metalness={0.96}
            roughness={0.14}
            clearcoat={0.85}
            clearcoatRoughness={0.08}
            reflectivity={1}
          />
        </mesh>

        {/* Inner dark obsidian geometric heart */}
        <mesh scale={0.46}>
          <octahedronGeometry args={[0.95, 0]} />
          <meshPhysicalMaterial
            color="#101012"
            metalness={0.95}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
      </group>

      {/* Outer architectural hexagonal chrome frame */}
      <group ref={hexFrameRef} rotation={[0.45, 0.35, 0.2]}>
        <mesh>
          <torusGeometry args={[1.95, 0.018, 12, 6]} />
          <meshPhysicalMaterial
            color="#e2e2e6"
            metalness={0.98}
            roughness={0.12}
            clearcoat={0.5}
          />
        </mesh>
        <mesh rotation={[0, Math.PI * 0.5, 0]}>
          <torusGeometry args={[1.95, 0.014, 12, 6]} />
          <meshStandardMaterial
            color="#f2d06b"
            metalness={0.95}
            roughness={0.2}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>

      {/* Orbiting glowing tech node satellites */}
      <group ref={orbitRef} rotation={[Math.PI * 0.34, 0, 0.25]}>
        {SATELLITE_ANGLES.map((angle, i) => (
          <mesh
            key={i}
            position={[Math.cos(angle) * 2.15, Math.sin(angle) * 2.15, 0]}
          >
            <octahedronGeometry args={[0.09, 0]} />
            <meshPhysicalMaterial
              color="#f2d06b"
              emissive="#d4af37"
              emissiveIntensity={0.65}
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
