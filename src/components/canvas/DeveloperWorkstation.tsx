"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";

interface DeveloperWorkstationProps {
  reducedMotion: boolean;
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function HoloPanel({
  position,
  rotation,
  width,
  height,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Translucent glass backing */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshPhysicalMaterial
          color="#121215"
          transparent
          opacity={0.55}
          metalness={0.3}
          roughness={0.2}
          clearcoat={0.6}
        />
      </mesh>
      {/* Thin gold border top/bottom */}
      <mesh position={[0, height / 2, 0.004]}>
        <boxGeometry args={[width, 0.014, 0.008]} />
        <meshStandardMaterial
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.45}
        />
      </mesh>
      <mesh position={[0, -height / 2, 0.004]}>
        <boxGeometry args={[width, 0.01, 0.008]} />
        <meshStandardMaterial
          color="#8c6d2e"
          transparent
          opacity={0.7}
        />
      </mesh>
      {/* Abstract code/data bars */}
      {[0.24, 0.08, -0.08, -0.24].map((offset, idx) => (
        <mesh
          key={idx}
          position={[
            -width * 0.14 + (idx % 2) * 0.06,
            offset * height,
            0.006,
          ]}
        >
          <boxGeometry
            args={[
              width * (idx === 0 ? 0.42 : idx === 1 ? 0.62 : idx === 2 ? 0.5 : 0.34),
              0.022,
              0.004,
            ]}
          />
          <meshStandardMaterial
            color={idx === 0 ? "#f2d06b" : "#d4af37"}
            emissive={idx === 0 ? "#f2d06b" : "#d4af37"}
            emissiveIntensity={idx === 0 ? 0.55 : 0.25}
            transparent
            opacity={idx === 0 ? 0.9 : 0.5}
          />
        </mesh>
      ))}
    </group>
  );
}

export function DeveloperWorkstation({
  reducedMotion,
  isMobile,
  pointerRef,
  scrollProgressRef,
}: DeveloperWorkstationProps) {
  const rootRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const panelOneRef = useRef<Group>(null);
  const panelTwoRef = useRef<Group>(null);
  const panelThreeRef = useRef<Group>(null);
  const leftArmRef = useRef<Group>(null);
  const rightArmRef = useRef<Group>(null);

  const scaleBase = isMobile ? 0.72 : 0.92;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const baseRotY = -0.38;
      const targetRotY = baseRotY + pointerRef.current.x * 0.35;
      const targetRotX = 0.16 - pointerRef.current.y * 0.18;
      const scrollTilt = scrollProgressRef.current * 0.26;
      const scrollScale = scaleBase * (1 - scrollProgressRef.current * 0.12);

      rootRef.current.rotation.y +=
        (targetRotY - rootRef.current.rotation.y) * Math.min(dt * 3.5, 1);
      rootRef.current.rotation.x +=
        (targetRotX + scrollTilt - rootRef.current.rotation.x) *
        Math.min(dt * 3.5, 1);

      rootRef.current.position.y = reducedMotion
        ? -0.35
        : -0.35 + Math.sin(t * 0.7) * 0.04 - scrollProgressRef.current * 0.2;

      rootRef.current.scale.setScalar(scrollScale);
    }

    if (reducedMotion) return;

    // Subtle focused head nod / breathing
    if (headRef.current) {
      headRef.current.rotation.x = 0.18 + Math.sin(t * 0.9) * 0.03;
      headRef.current.rotation.y = Math.sin(t * 0.45) * 0.05;
    }

    // Subtle typing motion on forearms
    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = 0.88 + Math.sin(t * 5.2) * 0.025;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = 0.88 + Math.cos(t * 4.8) * 0.025;
    }

    // Gentle drift for holographic UI panels
    if (panelOneRef.current) {
      panelOneRef.current.position.y = 1.48 + Math.sin(t * 0.9) * 0.06;
    }
    if (panelTwoRef.current) {
      panelTwoRef.current.position.y = 1.15 + Math.cos(t * 0.75) * 0.05;
    }
    if (panelThreeRef.current) {
      panelThreeRef.current.position.y = 1.82 + Math.sin(t * 0.65 + 1.2) * 0.05;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.35, 0]} scale={scaleBase}>
      {/* Minimal Obsidian Desk */}
      <group position={[0, -0.15, 0.2]}>
        <mesh>
          <boxGeometry args={[3.4, 0.08, 1.55]} />
          <meshPhysicalMaterial
            color="#111114"
            metalness={0.82}
            roughness={0.28}
            clearcoat={0.5}
          />
        </mesh>
        {/* Slim Metallic Gold Front Edge Trim */}
        <mesh position={[0, 0, 0.78]}>
          <boxGeometry args={[3.42, 0.024, 0.02]} />
          <meshPhysicalMaterial
            color="#d4af37"
            metalness={0.96}
            roughness={0.18}
          />
        </mesh>
        {/* Desk Legs */}
        {[
          [-1.5, -0.58, -0.55],
          [1.5, -0.58, -0.55],
          [-1.5, -0.58, 0.55],
          [1.5, -0.58, 0.55],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]}>
            <boxGeometry args={[0.06, 1.1, 0.06]} />
            <meshPhysicalMaterial
              color="#17171a"
              metalness={0.9}
              roughness={0.25}
            />
          </mesh>
        ))}
      </group>

      {/* Sleek Open Laptop on Desk */}
      <group position={[0, -0.09, 0.25]}>
        {/* Base */}
        <mesh>
          <boxGeometry args={[0.92, 0.032, 0.62]} />
          <meshPhysicalMaterial
            color="#1d1d22"
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>
        {/* Lid / Screen */}
        <group position={[0, 0.3, -0.3]} rotation={[-0.22, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.92, 0.6, 0.024]} />
            <meshPhysicalMaterial
              color="#151519"
              metalness={0.92}
              roughness={0.18}
            />
          </mesh>
          {/* Glowing Screen Face */}
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[0.84, 0.52]} />
            <meshStandardMaterial
              color="#0d0d10"
              emissive="#d4af37"
              emissiveIntensity={0.24}
              roughness={0.2}
            />
          </mesh>
          {/* Screen abstract gold code lines */}
          {[0.14, 0.05, -0.04, -0.13].map((y, idx) => (
            <mesh key={idx} position={[-0.12 + (idx % 2) * 0.04, y, 0.018]}>
              <boxGeometry args={[0.38 + (idx % 2) * 0.14, 0.018, 0.004]} />
              <meshStandardMaterial
                color="#f2d06b"
                emissive="#f2d06b"
                emissiveIntensity={0.7}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* Realistic Human Developer Seated Behind Laptop */}
      <group position={[0, 0.05, -0.72]}>
        {/* Ergonomic Chair Backrest */}
        <mesh position={[0, 0.68, -0.34]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.72, 1.05, 0.09]} />
          <meshPhysicalMaterial
            color="#0e0e11"
            metalness={0.5}
            roughness={0.55}
          />
        </mesh>
        {/* Gold Chair Spine Accent */}
        <mesh position={[0, 0.68, -0.39]} rotation={[-0.08, 0, 0]}>
          <boxGeometry args={[0.04, 0.9, 0.02]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.2} />
        </mesh>

        {/* Torso — fabric shirt */}
        <mesh position={[0, 0.58, 0]}>
          <capsuleGeometry args={[0.3, 0.44, 12, 24]} />
          <meshPhysicalMaterial
            color="#2a2d3a"
            metalness={0.0}
            roughness={0.85}
            clearcoat={0.0}
            sheen={0.3}
            sheenColor="#3a3f55"
          />
        </mesh>
        {/* Shirt collar */}
        <mesh position={[0, 0.86, 0.06]} rotation={[0.25, 0, 0]}>
          <torusGeometry args={[0.12, 0.035, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#1c1f2a" roughness={0.8} metalness={0} />
        </mesh>

        {/* Head — skin tone, face, hair */}
        <group ref={headRef} position={[0, 1.2, 0.02]}>
          {/* Skull / face (skin) */}
          <mesh>
            <sphereGeometry args={[0.21, 32, 32]} />
            <meshPhysicalMaterial
              color="#e8b896"
              metalness={0}
              roughness={0.62}
              clearcoat={0.05}
            />
          </mesh>
          {/* Jaw / chin taper */}
          <mesh position={[0, -0.12, 0.03]} scale={[0.85, 0.7, 0.9]}>
            <sphereGeometry args={[0.18, 24, 24]} />
            <meshPhysicalMaterial color="#e8b896" metalness={0} roughness={0.62} />
          </mesh>
          {/* Ears */}
          <mesh position={[-0.2, 0, 0]} scale={[0.4, 0.7, 0.5]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshPhysicalMaterial color="#d9a882" metalness={0} roughness={0.6} />
          </mesh>
          <mesh position={[0.2, 0, 0]} scale={[0.4, 0.7, 0.5]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshPhysicalMaterial color="#d9a882" metalness={0} roughness={0.6} />
          </mesh>

          {/* Hair — dark cap */}
          <mesh position={[0, 0.06, -0.02]} scale={[1.02, 0.85, 1.02]}>
            <sphereGeometry args={[0.21, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#1a1108" roughness={0.75} metalness={0} />
          </mesh>
          {/* Side hair */}
          <mesh position={[-0.19, -0.02, -0.02]} scale={[0.3, 0.7, 0.9]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#1a1108" roughness={0.75} metalness={0} />
          </mesh>
          <mesh position={[0.19, -0.02, -0.02]} scale={[0.3, 0.7, 0.9]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#1a1108" roughness={0.75} metalness={0} />
          </mesh>

          {/* Eyes */}
          <mesh position={[-0.07, 0.02, 0.18]}>
            <sphereGeometry args={[0.028, 16, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.3} />
          </mesh>
          <mesh position={[0.07, 0.02, 0.18]}>
            <sphereGeometry args={[0.028, 16, 16]} />
            <meshStandardMaterial color="#ffffff" roughness={0.3} />
          </mesh>
          {/* Pupils */}
          <mesh position={[-0.07, 0.02, 0.205]}>
            <sphereGeometry args={[0.014, 12, 12]} />
            <meshStandardMaterial color="#2a1810" roughness={0.2} />
          </mesh>
          <mesh position={[0.07, 0.02, 0.205]}>
            <sphereGeometry args={[0.014, 12, 12]} />
            <meshStandardMaterial color="#2a1810" roughness={0.2} />
          </mesh>
          {/* Eyebrows */}
          <mesh position={[-0.07, 0.075, 0.185]} rotation={[0, 0, -0.1]}>
            <boxGeometry args={[0.07, 0.018, 0.02]} />
            <meshStandardMaterial color="#1a1108" roughness={0.7} metalness={0} />
          </mesh>
          <mesh position={[0.07, 0.075, 0.185]} rotation={[0, 0, 0.1]}>
            <boxGeometry args={[0.07, 0.018, 0.02]} />
            <meshStandardMaterial color="#1a1108" roughness={0.7} metalness={0} />
          </mesh>
          {/* Nose */}
          <mesh position={[0, -0.03, 0.21]} rotation={[0.4, 0, 0]} scale={[0.5, 1, 0.6]}>
            <coneGeometry args={[0.045, 0.09, 12]} />
            <meshPhysicalMaterial color="#d9a882" metalness={0} roughness={0.6} />
          </mesh>
          {/* Mouth */}
          <mesh position={[0, -0.1, 0.18]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[0.08, 0.014, 0.015]} />
            <meshStandardMaterial color="#9c5a4a" roughness={0.6} metalness={0} />
          </mesh>

          {/* Glasses (developer vibe) */}
          <mesh position={[-0.07, 0.02, 0.2]}>
            <torusGeometry args={[0.055, 0.008, 8, 24]} />
            <meshStandardMaterial color="#0a0a0c" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0.07, 0.02, 0.2]}>
            <torusGeometry args={[0.055, 0.008, 8, 24]} />
            <meshStandardMaterial color="#0a0a0c" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Bridge */}
          <mesh position={[0, 0.02, 0.205]}>
            <boxGeometry args={[0.04, 0.008, 0.008]} />
            <meshStandardMaterial color="#0a0a0c" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>

        {/* Neck */}
        <mesh position={[0, 0.93, 0.01]}>
          <cylinderGeometry args={[0.09, 0.11, 0.16, 16]} />
          <meshPhysicalMaterial color="#d9a882" metalness={0} roughness={0.6} />
        </mesh>

        {/* Left Arm — shirt sleeve upper, skin forearm */}
        <group ref={leftArmRef} position={[-0.36, 0.74, 0.16]} rotation={[0.88, -0.15, 0.18]}>
          {/* Upper arm (sleeve) */}
          <mesh position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.09, 0.22, 8, 16]} />
            <meshPhysicalMaterial color="#2a2d3a" metalness={0} roughness={0.85} sheen={0.3} />
          </mesh>
          {/* Forearm (skin) */}
          <mesh position={[0, -0.42, 0]}>
            <capsuleGeometry args={[0.07, 0.2, 8, 16]} />
            <meshPhysicalMaterial color="#e8b896" metalness={0} roughness={0.62} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.56, 0.02]}>
            <boxGeometry args={[0.11, 0.1, 0.06]} />
            <meshPhysicalMaterial color="#e8b896" metalness={0} roughness={0.6} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.36, 0.74, 0.16]} rotation={[0.88, 0.15, -0.18]}>
          <mesh position={[0, -0.18, 0]}>
            <capsuleGeometry args={[0.09, 0.22, 8, 16]} />
            <meshPhysicalMaterial color="#2a2d3a" metalness={0} roughness={0.85} sheen={0.3} />
          </mesh>
          <mesh position={[0, -0.42, 0]}>
            <capsuleGeometry args={[0.07, 0.2, 8, 16]} />
            <meshPhysicalMaterial color="#e8b896" metalness={0} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.56, 0.02]}>
            <boxGeometry args={[0.11, 0.1, 0.06]} />
            <meshPhysicalMaterial color="#e8b896" metalness={0} roughness={0.6} />
          </mesh>
        </group>
      </group>

      {/* Subtle Floating Gold Holographic UI Panels */}
      <group ref={panelOneRef} position={[-1.42, 1.48, -0.05]}>
        <HoloPanel
          position={[0, 0, 0]}
          rotation={[0, 0.35, 0]}
          width={0.95}
          height={0.58}
        />
      </group>

      <group ref={panelTwoRef} position={[1.45, 1.15, -0.1]}>
        <HoloPanel
          position={[0, 0, 0]}
          rotation={[0, -0.38, 0]}
          width={1.05}
          height={0.62}
        />
      </group>

      {!isMobile ? (
        <group ref={panelThreeRef} position={[1.15, 1.82, -0.75]}>
          <HoloPanel
            position={[0, 0, 0]}
            rotation={[0.08, -0.22, 0]}
            width={0.76}
            height={0.44}
          />
        </group>
      ) : null}

      {/* Subtle Floor Gold Halo Ring */}
      <mesh position={[0, -1.12, -0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.65, 1.69, 96]} />
        <meshStandardMaterial
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.4}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}
