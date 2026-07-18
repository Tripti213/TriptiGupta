import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

const COUNT = 400;
const BOUND = 24;
const CONNECT_DIST = 3.8;

function Field() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const [positions, linePositions] = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const lines: number[] = [];
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * BOUND * 2;
      const y = (Math.random() - 0.5) * BOUND * 1.4;
      const z = (Math.random() - 0.5) * BOUND * 1.2;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      pts.push(new THREE.Vector3(x, y, z));
    }
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        if (pts[i].distanceToSquared(pts[j]) < CONNECT_DIST * CONNECT_DIST) {
          lines.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    return [pos, new Float32Array(lines)];
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015;
      pointsRef.current.rotation.x = Math.sin(t * 0.05) * 0.04;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y += delta * 0.015;
      linesRef.current.rotation.x = Math.sin(t * 0.05) * 0.04;
    }
    const cam = state.camera as THREE.PerspectiveCamera;
    cam.position.x += (mouse.current.x * 1.6 - cam.position.x) * Math.min(1, delta * 1.2);
    cam.position.y += (mouse.current.y * 1.0 - cam.position.y) * Math.min(1, delta * 1.2);
    cam.lookAt(0, 0, 0);
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.22}
          color="#ffffff"
          transparent
          opacity={1}
          sizeAttenuation
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#c4b5ff" transparent opacity={0.18} />
      </lineSegments>
    </>
  );
}

export default function Starfield() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 24], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Field />
        </Suspense>
      </Canvas>
    </div>
  );
}
