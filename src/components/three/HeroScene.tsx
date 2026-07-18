import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef, useEffect, useState } from "react";
import type { Mesh } from "three";

function Blob() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.12;
    ref.current.rotation.y = state.clock.elapsedTime * 0.16;
  });
  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref} scale={1}>
        <icosahedronGeometry args={[1, 48]} />
        <MeshDistortMaterial
          color="#b899ff"
          emissive="#4b2d8f"
          emissiveIntensity={0.15}
          roughness={0.35}
          metalness={0.4}
          distort={0.35}
          speed={1.2}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-full w-full" />;

  return (
    <Canvas camera={{ position: [0, 0, 4.5], fov: 40 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 2, 3]} intensity={0.9} color="#f0e6ff" />
        <pointLight position={[-3, -2, -2]} intensity={0.4} color="#8b5cf6" />
        <Blob />
      </Suspense>
    </Canvas>
  );
}
