import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Html, Line, Billboard } from "@react-three/drei";
import { Suspense, useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

type Project = {
  title: string;
  tag: string;
  image: string;
};

const NODE_POS: [number, number, number][] = [
  [-3.4, 1.2, 0.4],
  [0, -1.8, -0.6],
  [3.4, 1.2, 0.4],
];

const SUN_POS: [number, number, number] = [0, 1.6, 0];
const SCREEN_POS: [number, number, number] = [0, 3.2, 0.8];

function Screen({ image }: { image: string }) {
  return (
    <Html position={SCREEN_POS} center distanceFactor={10} pointerEvents="none">
      <div className="pointer-events-none flex flex-col items-center" style={{ perspective: "800px" }}>
        <div
          className="relative h-44 w-72 overflow-hidden rounded-xl border border-cyan-300/30 bg-black/60 shadow-[0_0_50px_-12px_rgba(139,92,246,0.45)] backdrop-blur-sm"
          style={{ transform: "rotateX(8deg) rotateY(-6deg)", transformStyle: "preserve-3d" }}
        >
          <img src={image} alt="project preview" className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-violet-500/10 to-cyan-400/10" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
        </div>
        <div className="mt-3 h-1 w-28 rounded-full bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />
      </div>
    </Html>
  );
}

function Scene({ projects, activeIndex, setActive }: { projects: Project[]; activeIndex: number; setActive: (i: number) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const rect = (e.target as HTMLElement)?.getBoundingClientRect?.();
      if (!rect) return;
      mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y += (mouse.current.x * 0.18 - groupRef.current.rotation.y) * Math.min(1, delta * 2);
    groupRef.current.rotation.x += (-mouse.current.y * 0.08 - groupRef.current.rotation.x) * Math.min(1, delta * 2);
    // gentle idle sway
    groupRef.current.rotation.z = Math.sin(t * 0.2) * 0.015;
  });

  const activePos = NODE_POS[activeIndex];

  return (
    <group ref={groupRef}>
      {/* central sun */}
      <mesh position={SUN_POS}>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshBasicMaterial color="#f0e6ff" />
      </mesh>
      <pointLight position={SUN_POS} intensity={1.2} color="#c4b5ff" distance={20} />

      {/* lines from sun to each node */}
      {NODE_POS.map((pos, i) => (
        <Line key={`sun-${i}`} points={[SUN_POS, pos]} color="#8b5cf6" lineWidth={1} transparent opacity={0.25} />
      ))}

      {/* active node to screen */}
      <Line points={[activePos, SCREEN_POS]} color="#22d3ee" lineWidth={1.5} transparent opacity={0.45} />

      {/* project nodes */}
      {projects.map((p, i) => {
        const isActive = i === activeIndex;
        return (
          <group key={p.title} position={NODE_POS[i]}>
            <mesh
              onPointerEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <sphereGeometry args={[isActive ? 0.28 : 0.18, 32, 32]} />
              <meshBasicMaterial color={isActive ? "#22d3ee" : "#a78bfa"} />
            </mesh>
            {/* outer halo */}
            <mesh scale={isActive ? 1.6 : 1.2}>
              <sphereGeometry args={[0.22, 32, 32]} />
              <meshBasicMaterial color={isActive ? "#22d3ee" : "#7c3aed"} transparent opacity={0.15} />
            </mesh>
            <Html
              position={[0, isActive ? 0.55 : 0.42, 0]}
              center
              distanceFactor={10}
              pointerEvents="none"
            >
              <div className={`text-center transition-all duration-300 ${isActive ? "opacity-100 scale-110" : "opacity-70 scale-100"}`}>
                <p className="whitespace-nowrap font-display text-sm text-foreground md:text-base">
                  {p.title}
                </p>
                <p className="hidden whitespace-nowrap font-mono text-[10px] text-glow-cyan md:block">
                  {p.tag}
                </p>
              </div>
            </Html>
          </group>
        );
      })}

      {/* floating screen with active project image */}
      <Screen image={projects[activeIndex].image} />
    </group>
  );
}

export default function ProjectConstellation({
  projects,
  activeIndex,
  setActiveIndex,
}: {
  projects: Project[];
  activeIndex: number;
  setActiveIndex: (i: number) => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="h-full w-full" />;

  return (
    <Canvas
      camera={{ position: [0, 1.7, 10.5], fov: 38 }}
      dpr={[1, 2]}
      className="h-[560px] w-full md:h-[640px]"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 4, 6]} intensity={0.7} color="#fff5e8" />
        <pointLight position={[-4, 2, 4]} intensity={0.4} color="#22d3ee" />
        <Scene projects={projects} activeIndex={activeIndex} setActive={setActiveIndex} />
      </Suspense>
    </Canvas>
  );
}
