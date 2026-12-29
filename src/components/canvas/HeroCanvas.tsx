"use client";

import React, { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { HumanRobotCollaboration } from "./HumanRobotCollaboration";
import { AmbientParticles } from "./AmbientParticles";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function WebGLFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-64 w-64 sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(242,208,107,0.32),rgba(212,175,55,0.08)_45%,transparent_72%)] blur-xl" />
        <div className="absolute inset-6 rounded-full border border-[#d4af37]/35" />
        <div className="absolute inset-12 rounded-full border border-[#f2d06b]/20" />
        <div className="absolute inset-16 rounded-full border border-[#d4af37]/50 bg-[#111111]/80 shadow-[inset_0_0_40px_rgba(212,175,55,0.16)]" />
      </div>
    </div>
  );
}

interface HeroCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export function HeroCanvas({ scrollProgressRef }: HeroCanvasProps) {
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 768px)");

    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);

    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    mqMotion.addEventListener("change", onMotionChange);
    mqMobile.addEventListener("change", onMobileChange);

    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (!gl) setWebglAvailable(false);
    } catch {
      setWebglAvailable(false);
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (reducedMotion || e.touches.length === 0) return;
      const touch = e.touches[0];
      const nx = (touch.clientX / window.innerWidth) * 2 - 1;
      const ny = -(touch.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      mqMotion.removeEventListener("change", onMotionChange);
      mqMobile.removeEventListener("change", onMobileChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [reducedMotion]);

  if (!webglAvailable) {
    return <WebGLFallback />;
  }

  return (
    <div ref={containerRef} className="relative h-full w-full" aria-hidden="true">
      <CanvasErrorBoundary fallback={<WebGLFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const onContextLost = (event: Event) => {
              event.preventDefault();
              setWebglAvailable(false);
            };
            canvas.addEventListener("webglcontextlost", onContextLost, false);
          }}
        >
          <ambientLight intensity={0.22} color="#f5f3ee" />
          <directionalLight
            position={[4.5, 4, 5]}
            intensity={2.2}
            color="#f2d06b"
          />
          <directionalLight
            position={[-4.5, 2.5, -3]}
            intensity={1.1}
            color="#e6e8f0"
          />
          <pointLight
            position={[0, -3, 2]}
            intensity={0.75}
            color="#d4af37"
          />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#f2d06b"
              position={[5, 4, 4]}
              scale={[6, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.4}
              color="#ffffff"
              position={[-5, 3, -2]}
              scale={6}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={0.9}
              color="#d4af37"
              position={[0, -5, 2]}
              scale={[8, 4, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <HumanRobotCollaboration
            reducedMotion={reducedMotion}
            isMobile={isMobile}
            pointerRef={pointerRef}
            scrollProgressRef={scrollProgressRef}
          />
          <AmbientParticles
            count={isMobile ? 60 : 150}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
