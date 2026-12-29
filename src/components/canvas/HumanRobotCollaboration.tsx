"use client";

import { Suspense, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, useTexture } from "@react-three/drei";
import { SRGBColorSpace } from "three";
import type { Group, Mesh, MeshStandardMaterial, Texture } from "three";

interface HumanRobotCollaborationProps {
  reducedMotion: boolean;
  isMobile: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

/** Base aspect ratios of the generated cutout assets. */
const HUMAN_ASPECT = 1680 / 2240; // portrait_4_3
const ROBOT_ASPECT = 1440 / 2560; // portrait_16_9

const HUMAN_IMAGE = "/images/real-human-working.jpg";
const ROBOT_IMAGE = "/images/robot-figure.jpg";

/** Vertical crop applied to the human image to trim empty black margins. */
const HUMAN_CROP = { repeatY: 0.6, offsetY: 0.15 };

/**
 * Combined hero scene: a real photographic developer working at his computer
 * while a real photographic AI robot works alongside him. A glowing data link
 * runs from the developer's computer to the robot. Both figures are rendered
 * as camera-facing billboards layered into the 3D scene.
 */
export function HumanRobotCollaboration({
  reducedMotion,
  isMobile,
  pointerRef,
  scrollProgressRef,
}: HumanRobotCollaborationProps) {
  const rootRef = useRef<Group>(null);
  const streamRef = useRef<Mesh>(null);

  const groupScale = isMobile ? 0.55 : 0.72;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.28;
      const targetRotX = -pointerRef.current.y * 0.12;
      const scrollTilt = scrollProgressRef.current * 0.22;
      const scrollScale = groupScale * (1 - scrollProgressRef.current * 0.12);

      rootRef.current.rotation.y +=
        (targetRotY - rootRef.current.rotation.y) * Math.min(dt * 4, 1);
      rootRef.current.rotation.x +=
        (targetRotX + scrollTilt - rootRef.current.rotation.x) *
        Math.min(dt * 4, 1);

      rootRef.current.position.y = reducedMotion
        ? -0.1
        : -0.1 + Math.sin(t * 0.6) * 0.06 - scrollProgressRef.current * 0.22;

      rootRef.current.scale.setScalar(scrollScale);
    }

    if (reducedMotion || !streamRef.current) return;

    // Pulsing data link between the computer and the robot
    const mat = streamRef.current.material as MeshStandardMaterial;
    mat.emissiveIntensity = 0.5 + Math.sin(t * 3) * 0.35;
  });

  return (
    <group ref={rootRef} position={[0, -0.1, 0]} scale={groupScale}>
      {/* ===== Real photographic figures (camera-facing billboards) ===== */}
      <Suspense fallback={null}>
        {/* Developer working at his computer (left) */}
        <Billboard position={[-1.65, 0.05, 0]}>
          <RealFigure
            src={HUMAN_IMAGE}
            height={2.3}
            aspectBase={HUMAN_ASPECT}
            crop={HUMAN_CROP}
          />
        </Billboard>

        {/* AI robot working (right) */}
        <Billboard position={[1.86, 0.32, 0.1]}>
          <RealFigure
            src={ROBOT_IMAGE}
            height={3.15}
            aspectBase={ROBOT_ASPECT}
          />
        </Billboard>
      </Suspense>

      {/* ===== Data link: developer's computer → robot ===== */}
      <mesh
        ref={streamRef}
        position={[0.55, 0.7, 0.1]}
        rotation={[0, 0, Math.PI * 0.015]}
      >
        <boxGeometry args={[2.4, 0.018, 0.018]} />
        <meshStandardMaterial
          color="#f2d06b"
          emissive="#d4af37"
          emissiveIntensity={0.7}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Data packets traveling along the link toward the robot */}
      {[0, 1, 2].map((i) => (
        <DataPacket key={i} index={i} reducedMotion={reducedMotion} />
      ))}

      {/* Shared floor halo grounding both figures */}
      <mesh position={[0.1, -1.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.6, 2.66, 128]} />
        <meshStandardMaterial
          color="#d4af37"
          emissive="#d4af37"
          emissiveIntensity={0.35}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}

/**
 * A photographic figure rendered on a plane. The source images are shot on a
 * near-black background matching the hero, so they composite seamlessly.
 * `toneMapped` is disabled so the photo keeps its authored tonality.
 */
function RealFigure({
  src,
  height,
  aspectBase,
  crop,
}: {
  src: string;
  height: number;
  aspectBase: number;
  crop?: { repeatY: number; offsetY: number };
}) {
  const texture = useTexture(src) as Texture;
  const repeatY = crop?.repeatY ?? 1;
  const offsetY = crop?.offsetY ?? 0;

  useMemo(() => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
    texture.repeat.set(1, repeatY);
    texture.offset.set(0, offsetY);
    texture.needsUpdate = true;
  }, [texture, repeatY, offsetY]);

  const width = (height * aspectBase) / repeatY;

  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent toneMapped={false} />
    </mesh>
  );
}

/** Small glowing cube that travels from the computer to the robot. */
function DataPacket({
  index,
  reducedMotion,
}: {
  index: number;
  reducedMotion: boolean;
}) {
  const ref = useRef<Mesh>(null);
  const offset = index / 3;

  useFrame((state) => {
    if (reducedMotion || !ref.current) return;
    const t = (state.clock.getElapsedTime() * 0.5 + offset) % 1;
    // Travel from the computer (left, x=-0.65) to the robot (right, x=1.75)
    ref.current.position.x = -0.65 + t * 2.4;
    ref.current.position.y = 0.7;
    ref.current.position.z = 0.1;
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.08, 0.08, 0.08]} />
      <meshStandardMaterial
        color="#f2d06b"
        emissive="#d4af37"
        emissiveIntensity={1.4}
      />
    </mesh>
  );
}
