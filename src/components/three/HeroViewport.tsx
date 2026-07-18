import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, type MouseEvent } from "react";
import triptiPhoto from "@/assets/tripti.jpg";

export default function HeroViewport() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 40, damping: 20 });
  const springY = useSpring(y, { stiffness: 40, damping: 20 });

  const moveX = useTransform(springX, [-0.5, 0.5], [-18, 18]);
  const moveY = useTransform(springY, [-0.5, 0.5], [-18, 18]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: moveX, y: moveY, rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1200 }}
      className="relative mx-auto aspect-square w-full max-w-sm md:max-w-md"
    >
      {/* subtle orb glow behind */}
      <div className="pointer-events-none absolute -inset-[10%] -z-10 rounded-full bg-gradient-radial from-glow-violet/35 via-glow/15 to-transparent blur-3xl" />

      {/* orbit rings */}
      <div className="pointer-events-none absolute inset-0 rounded-full border border-glow-violet/30" />
      <div
        className="pointer-events-none absolute inset-[10%] rounded-full border border-dashed border-glow-cyan/40"
        style={{ animation: "spin 24s linear infinite" }}
      />
      <div
        className="pointer-events-none absolute inset-[22%] rounded-full border border-glow/25"
        style={{ animation: "spin 16s linear infinite reverse" }}
      />
      <div
        className="pointer-events-none absolute inset-[34%] rounded-full border border-white/10"
        style={{ animation: "spin 10s linear infinite" }}
      />

      {/* orbiting dots */}
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-cyan shadow-[0_0_10px_#22d3ee]"
        style={{
          animation: "orbit 10s linear infinite",
          ["--orbit-radius" as string]: "46%",
        }}
      />
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow shadow-[0_0_8px_#c9b6ff]"
        style={{
          animation: "orbit-reverse 14s linear infinite",
          ["--orbit-radius" as string]: "38%",
        }}
      />
      <span
        className="pointer-events-none absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-star animate-twinkle"
        style={{
          animation: "orbit 22s linear infinite",
          ["--orbit-radius" as string]: "50%",
        }}
      />

      {/* photo */}
      <div className="absolute inset-[14%] overflow-hidden rounded-full border border-white/20 bg-card/40 shadow-2xl shadow-glow-violet/30">
        <img
          src={triptiPhoto}
          alt="Tripti Gupta"
          className="h-full w-full object-cover brightness-110 contrast-110"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
      </div>

      {/* corner badge */}
      <div className="absolute bottom-4 left-4 rounded-full border border-border bg-card/80 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground backdrop-blur-md">
        CS · IIIT Vadodara
      </div>
    </motion.div>
  );
}
