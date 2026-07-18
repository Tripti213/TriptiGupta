import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import type { Mesh } from "three";

function WireframeBlob() {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const distortRef = useRef(0.15);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.18;
    meshRef.current.rotation.y += delta * 0.26;

    // Ease the distortion amount toward its target for a smooth morph on hover.
    const target = hovered ? 0.65 : 0.15;
    distortRef.current += (target - distortRef.current) * delta * 3;
    const mat = meshRef.current.material as unknown as { distort: number };
    if (mat) mat.distort = distortRef.current;
  });

  return (
    <Icosahedron
      ref={meshRef}
      args={[1.6, 1]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <MeshDistortMaterial
        color="#e5e7eb"
        wireframe
        distort={0.15}
        speed={2}
        roughness={0.4}
      />
    </Icosahedron>
  );
}

export default function HeroShape() {
  return (
    <div className="pointer-events-auto h-full w-full [filter:drop-shadow(0_0_30px_rgba(226,232,240,0.25))]">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={0.8} />
        <WireframeBlob />
      </Canvas>
    </div>
  );
}
