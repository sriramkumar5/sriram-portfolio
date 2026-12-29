"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group, Mesh, MeshStandardMaterial } from "three";

interface RobotProps {
  reducedMotion: boolean;
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const SATELLITE_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];

/**
 * Stylized chrome + gold AI robot figure.
 * Replaces the gold torus-knot sculpture as the hero centerpiece.
 * Same interaction model as GoldSculpture: pointer tilt + scroll parallax.
 */
export function Robot({
  reducedMotion,
  isMobile,
  pointerRef,
  scrollProgressRef,
}: RobotProps) {
  const rootRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const torsoRef = useRef<Group>(null);
  const leftArmRef = useRef<Group>(null);
  const rightArmRef = useRef<Group>(null);
  const leftForearmRef = useRef<Group>(null);
  const rightForearmRef = useRef<Group>(null);
  const chestCoreRef = useRef<Mesh>(null);
  const orbitRef = useRef<Group>(null);

  const scaleBase = isMobile ? 0.72 : 0.92;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.4;
      const targetRotX = -pointerRef.current.y * 0.22;
      const scrollTilt = scrollProgressRef.current * 0.34;
      const scrollScale = scaleBase * (1 - scrollProgressRef.current * 0.16);

      rootRef.current.rotation.y +=
        (targetRotY - rootRef.current.rotation.y) * Math.min(dt * 4, 1);
      rootRef.current.rotation.x +=
        (targetRotX + scrollTilt - rootRef.current.rotation.x) *
        Math.min(dt * 4, 1);

      rootRef.current.position.y = reducedMotion
        ? 0
        : Math.sin(t * 0.7) * 0.1 - scrollProgressRef.current * 0.28;

      rootRef.current.scale.setScalar(scrollScale);
    }

    if (reducedMotion) return;

    // Breathing torso
    if (torsoRef.current) {
      torsoRef.current.scale.y = 1 + Math.sin(t * 1.1) * 0.012;
    }

    // Head: idle scan + subtle pointer follow
    if (headRef.current) {
      headRef.current.rotation.y =
        Math.sin(t * 0.45) * 0.18 + pointerRef.current.x * 0.25;
      headRef.current.rotation.x =
        -0.05 + Math.sin(t * 0.32) * 0.06 - pointerRef.current.y * 0.12;
    }

    // Arms: gentle sway, forearms typing-ish motion
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.12 + Math.sin(t * 0.9) * 0.04;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = -0.12 + Math.cos(t * 0.85) * 0.04;
    }
    if (leftForearmRef.current) {
      leftForearmRef.current.rotation.x = 0.35 + Math.sin(t * 2.1) * 0.06;
    }
    if (rightForearmRef.current) {
      rightForearmRef.current.rotation.x = 0.35 + Math.cos(t * 2.3) * 0.06;
    }

    // Chest core pulse
    if (chestCoreRef.current) {
      const mat = chestCoreRef.current.material as MeshStandardMaterial;
      mat.emissiveIntensity = 0.6 + Math.sin(t * 2.2) * 0.35;
    }

    // Orbiting nodes
    if (orbitRef.current) {
      orbitRef.current.rotation.z += dt * 0.14;
      orbitRef.current.rotation.y += dt * 0.05;
    }
  });

  return (
    <group ref={rootRef} scale={scaleBase}>
      {/* ===== Head ===== */}
      <group ref={headRef} position={[0, 1.55, 0]}>
        {/* Cranium */}
        <mesh castShadow>
          <sphereGeometry args={[0.34, 32, 32]} />
          <meshPhysicalMaterial
            color="#1a1a20"
            metalness={0.92}
            roughness={0.18}
            clearcoat={0.8}
          />
        </mesh>
        {/* Face plate (flatter front) */}
        <mesh position={[0, -0.02, 0.18]}>
          <sphereGeometry args={[0.3, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshPhysicalMaterial
            color="#202028"
            metalness={0.95}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>
        {/* Glowing visor */}
        <mesh position={[0, 0.02, 0.28]}>
          <boxGeometry args={[0.42, 0.1, 0.05]} />
          <meshStandardMaterial
            color="#f2d06b"
            emissive="#d4af37"
            emissiveIntensity={1.1}
            metalness={0.9}
            roughness={0.12}
          />
        </mesh>
        {/* Antenna */}
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.18, 8]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.53, 0]}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial
            color="#f2d06b"
            emissive="#d4af37"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>

      {/* Neck */}
      <mesh position={[0, 1.18, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.2, 16]} />
        <meshPhysicalMaterial color="#16161c" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* ===== Torso ===== */}
      <group ref={torsoRef} position={[0, 0.65, 0]}>
        {/* Main chest block */}
        <mesh castShadow>
          <boxGeometry args={[0.92, 1.0, 0.52]} />
          <meshPhysicalMaterial
            color="#181820"
            metalness={0.9}
            roughness={0.22}
            clearcoat={0.5}
          />
        </mesh>
        {/* Chest core / reactor */}
        <mesh ref={chestCoreRef} position={[0, 0.1, 0.28]}>
          <circleGeometry args={[0.16, 32]} />
          <meshStandardMaterial
            color="#f2d06b"
            emissive="#d4af37"
            emissiveIntensity={0.8}
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>
        {/* Core ring */}
        <mesh position={[0, 0.1, 0.27]} rotation={[0, 0, 0]}>
          <ringGeometry args={[0.17, 0.21, 32]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.18} />
        </mesh>
        {/* Gold shoulder pauldrons */}
        <mesh position={[-0.55, 0.4, 0]}>
          <sphereGeometry args={[0.2, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[0.55, 0.4, 0]}>
          <sphereGeometry args={[0.2, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>
        {/* Abdomen seam */}
        <mesh position={[0, -0.35, 0.26]}>
          <boxGeometry args={[0.5, 0.02, 0.02]} />
          <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* ===== Left Arm ===== */}
      <group ref={leftArmRef} position={[-0.55, 1.05, 0]}>
        {/* Upper arm */}
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.1, 0.36, 8, 16]} />
          <meshPhysicalMaterial color="#1a1a22" metalness={0.88} roughness={0.25} />
        </mesh>
        {/* Elbow joint */}
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>
        {/* Forearm */}
        <group ref={leftForearmRef} position={[0, -0.5, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.09, 0.32, 8, 16]} />
            <meshPhysicalMaterial color="#16161c" metalness={0.9} roughness={0.22} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.48, 0]}>
            <boxGeometry args={[0.16, 0.16, 0.14]} />
            <meshPhysicalMaterial color="#1e1e26" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* ===== Right Arm ===== */}
      <group ref={rightArmRef} position={[0.55, 1.05, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.1, 0.36, 8, 16]} />
          <meshPhysicalMaterial color="#1a1a22" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>
        <group ref={rightForearmRef} position={[0, -0.5, 0]}>
          <mesh position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.09, 0.32, 8, 16]} />
            <meshPhysicalMaterial color="#16161c" metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.48, 0]}>
            <boxGeometry args={[0.16, 0.16, 0.14]} />
            <meshPhysicalMaterial color="#1e1e26" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </group>

      {/* ===== Hips ===== */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.78, 0.28, 0.46]} />
        <meshPhysicalMaterial color="#16161c" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* ===== Legs ===== */}
      {/* Left leg */}
      <group position={[-0.24, -0.1, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.13, 0.4, 8, 16]} />
          <meshPhysicalMaterial color="#1a1a22" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.82, 0.04]}>
          <boxGeometry args={[0.2, 0.32, 0.28]} />
          <meshPhysicalMaterial color="#16161c" metalness={0.9} roughness={0.22} />
        </mesh>
        {/* Foot */}
        <mesh position={[0, -1.0, 0.1]}>
          <boxGeometry args={[0.22, 0.08, 0.36]} />
          <meshPhysicalMaterial color="#1e1e26" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Right leg */}
      <group position={[0.24, -0.1, 0]}>
        <mesh position={[0, -0.32, 0]}>
          <capsuleGeometry args={[0.13, 0.4, 8, 16]} />
          <meshPhysicalMaterial color="#1a1a22" metalness={0.88} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.62, 0]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.82, 0.04]}>
          <boxGeometry args={[0.2, 0.32, 0.28]} />
          <meshPhysicalMaterial color="#16161c" metalness={0.9} roughness={0.22} />
        </mesh>
        <mesh position={[0, -1.0, 0.1]}>
          <boxGeometry args={[0.22, 0.08, 0.36]} />
          <meshPhysicalMaterial color="#1e1e26" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* ===== Orbiting satellite nodes (kept from the sculpture) ===== */}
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
