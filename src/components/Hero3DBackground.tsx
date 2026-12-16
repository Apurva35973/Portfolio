import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import type * as THREE from 'three';

function FloatingCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.22;
    meshRef.current.rotation.x += delta * 0.1;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={meshRef} position={[2.4, 0.2, -1]}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#6d28d9"
          emissiveIntensity={0.55}
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>
    </Float>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function AuroraFallback() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-violet-600/20 blur-[110px]" />
      <div className="absolute right-0 top-24 h-96 w-96 rounded-full bg-cyan-500/15 blur-[130px]" />
    </div>
  );
}

export default function Hero3DBackground() {
  const [canRender3D, setCanRender3D] = useState(false);

  const reducedMotion = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  );

  useEffect(() => {
    if (reducedMotion) return;
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') || canvas.getContext('webgl');
      const lowEnd =
        typeof navigator !== 'undefined' &&
        navigator.hardwareConcurrency &&
        navigator.hardwareConcurrency <= 2;
      if (gl && !lowEnd) {
        setCanRender3D(true);
      }
    } catch {
      setCanRender3D(false);
    }
  }, [reducedMotion]);

  if (!canRender3D) {
    return <AuroraFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<AuroraFallback />}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <AuroraFallback />
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={0.7} />
          <pointLight position={[5, 5, 5]} intensity={1.8} color="#a855f7" />
          <FloatingCore />
          <Sparkles
            count={48}
            scale={10}
            size={1.7}
            speed={0.35}
            opacity={0.45}
            color="#a78bfa"
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
