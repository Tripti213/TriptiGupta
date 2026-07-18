import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Float, ContactShadows, Environment } from "@react-three/drei";
import { Suspense, useRef, useEffect, useState, useMemo } from "react";
import * as THREE from "three";

function Laptop({ image, pointer }: { image: string; pointer: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null);
  const texture = useLoader(THREE.TextureLoader, image);
  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
  }, [texture]);

  useFrame((_, delta) => {
    if (!group.current) return;
    const targetY = pointer.x * 0.35;
    const targetX = -pointer.y * 0.12;
    group.current.rotation.y += (targetY - group.current.rotation.y) * Math.min(1, delta * 3);
    group.current.rotation.x += (targetX - group.current.rotation.x) * Math.min(1, delta * 3);
  });

  // Screen tilt: back edge lifted; open ~105° from base
  const screenTilt = -0.18; // radians back from vertical

  return (
    <Float speed={1.1} rotationIntensity={0.1} floatIntensity={0.35}>
      <group ref={group} position={[0, -0.35, 0]}>
        {/* Base */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.14, 2.4]} />
          <meshStandardMaterial color="#1c1c26" metalness={0.75} roughness={0.3} />
        </mesh>
        {/* Trackpad */}
        <mesh position={[0, 0.075, 0.55]}>
          <boxGeometry args={[1.3, 0.006, 0.85]} />
          <meshStandardMaterial color="#0e0e16" metalness={0.4} roughness={0.6} />
        </mesh>
        {/* Keyboard well */}
        <mesh position={[0, 0.075, -0.4]}>
          <boxGeometry args={[3.0, 0.006, 1.05]} />
          <meshStandardMaterial color="#0e0e16" metalness={0.3} roughness={0.7} />
        </mesh>

        {/* Screen: hinged at back-top of base */}
        <group position={[0, 0.07, -1.2]} rotation={[screenTilt, 0, 0]}>
          {/* Screen back panel — sits above hinge */}
          <mesh position={[0, 1.15, -0.04]} castShadow>
            <boxGeometry args={[3.6, 2.3, 0.08]} />
            <meshStandardMaterial color="#14141e" metalness={0.75} roughness={0.35} />
          </mesh>
          {/* Bezel */}
          <mesh position={[0, 1.15, 0.005]}>
            <planeGeometry args={[3.4, 2.1]} />
            <meshStandardMaterial color="#050508" metalness={0.2} roughness={0.5} />
          </mesh>
          {/* Display image */}
          <mesh position={[0, 1.15, 0.012]}>
            <planeGeometry args={[3.24, 1.94]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
          </mesh>
          {/* Subtle screen glow */}
          <mesh position={[0, 1.15, 0.014]}>
            <planeGeometry args={[3.24, 1.94]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.03} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function LaptopScene({ image }: { image: string }) {
  const [mounted, setMounted] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-full w-full" />;

  return (
    <Canvas
      camera={{ position: [0, 1.4, 5.6], fov: 34 }}
      dpr={[1, 2]}
      shadows
      onPointerMove={(e) => {
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        setPointer({
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
        });
      }}
      onPointerLeave={() => setPointer({ x: 0, y: 0 })}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 6, 4]} intensity={1.3} color="#fff5e8" castShadow />
        <pointLight position={[-3, 2, 2]} intensity={0.5} color="#c9a8ff" />
        <Laptop image={image} pointer={pointer} />
        <ContactShadows position={[0, -0.42, 0]} opacity={0.55} scale={9} blur={2.8} far={5} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
