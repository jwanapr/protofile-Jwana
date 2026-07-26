import React, { useRef, Suspense } from 'react';

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// ── Clean monochrome background — subtle fog, NO dots, NO beams ────────────
const CSSFallbackScene = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Soft ambient fog layers */}
    <div style={{
      position: 'absolute', inset: 0,
      background: `
        radial-gradient(ellipse 100% 55% at 15% -5%,  rgba(255,255,255,0.04) 0%, transparent 65%),
        radial-gradient(ellipse 80%  50% at 85% 105%, rgba(255,255,255,0.03) 0%, transparent 60%),
        radial-gradient(ellipse 60%  40% at 50%  50%, rgba(255,255,255,0.02) 0%, transparent 55%)
      `,
      animation: 'fog 20s ease-in-out infinite alternate',
    }} />
    <div style={{
      position: 'absolute', inset: 0,
      background: `
        radial-gradient(ellipse 90% 50% at 70% 0%,   rgba(255,255,255,0.03) 0%, transparent 60%),
        radial-gradient(ellipse 70% 45% at 5%  95%,  rgba(255,255,255,0.02) 0%, transparent 55%)
      `,
      animation: 'fog 26s ease-in-out infinite alternate-reverse',
    }} />

    {/* Very fine diagonal lines — barely visible texture */}
    <div style={{
      position: 'absolute', inset: 0,
      backgroundImage: `repeating-linear-gradient(
        -55deg,
        transparent,
        transparent 60px,
        rgba(255,255,255,0.012) 60px,
        rgba(255,255,255,0.012) 61px
      )`,
    }} />

    <style>{`
      @keyframes fog {
        0%   { opacity: 0.6; transform: scale(1) translate(0,0); }
        50%  { opacity: 1;   transform: scale(1.04) translate(0.5%, -0.5%); }
        100% { opacity: 0.7; transform: scale(0.97) translate(-0.5%, 0.5%); }
      }
    `}</style>
  </div>
);

// Lazy Three.js — monochrome wireframe geometry
const ThreeScene = React.lazy(async () => {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
  if (!gl) return { default: CSSFallbackScene };

  const [{ Canvas, useFrame }, { Float, Points, PointMaterial }, THREE, { random }] = await Promise.all([
    import('@react-three/fiber'),
    import('@react-three/drei'),
    import('three'),
    import('maath'),
  ]);

  function ParticleField() {
    const ref = useRef<THREE.Points>(null);
    const [sphere] = React.useState(() =>
      random.inSphere(new Float32Array(600 * 3), { radius: 10 }) as Float32Array
    );
    useFrame((_s, delta) => {
      if (ref.current) {
        ref.current.rotation.x -= delta / 12;
        ref.current.rotation.y -= delta / 18;
      }
    });
    return (
      <group rotation={[0, 0, Math.PI / 4]}>
        <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
          <PointMaterial transparent color="#ffffff" size={0.025} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.25} />
        </Points>
      </group>
    );
  }

  function FloatingGeo({ position, geometry, color, speed = 1, floatIntensity = 2 }: {
    position: [number, number, number]; geometry: THREE.BufferGeometry;
    color: string; speed?: number; floatIntensity?: number;
  }) {
    const meshRef = useRef<THREE.Mesh>(null);
    useFrame((_s, delta) => {
      if (meshRef.current) {
        meshRef.current.rotation.x += delta * 0.18 * speed;
        meshRef.current.rotation.y += delta * 0.25 * speed;
      }
    });
    return (
      <Float speed={speed} rotationIntensity={1} floatIntensity={floatIntensity}>
        <mesh ref={meshRef} position={position} geometry={geometry}>
          <meshStandardMaterial color={color} wireframe transparent opacity={0.18} emissive={color} emissiveIntensity={0.3} />
        </mesh>
      </Float>
    );
  }

  const icosahedron = new THREE.IcosahedronGeometry(1.5, 0);
  const octahedron  = new THREE.OctahedronGeometry(1.2, 0);
  const torusKnot   = new THREE.TorusKnotGeometry(1, 0.3, 64, 16);

  function Scene3D() {
    return (
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]}   intensity={0.8} color="#ffffff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#aaaaaa" />
        <ParticleField />
        <FloatingGeo position={[-4, 2, -2]} geometry={icosahedron} color="#d4d4d4" speed={1.5} />
        <FloatingGeo position={[4, -2, -1]} geometry={octahedron}  color="#a3a3a3" speed={1.2} />
        <FloatingGeo position={[3, 3, -3]}  geometry={torusKnot}   color="#e5e5e5" speed={0.8} />
      </Canvas>
    );
  }

  return { default: Scene3D };
});

export const Hero3DScene = () => (
  <div className="absolute inset-0 z-0 pointer-events-none">
    <WebGLErrorBoundary fallback={<CSSFallbackScene />}>
      <Suspense fallback={<CSSFallbackScene />}>
        <ThreeScene />
      </Suspense>
    </WebGLErrorBoundary>
  </div>
);
