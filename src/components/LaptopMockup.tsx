import type { ReactNode } from "react";

export default function LaptopMockup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto w-full ${className}`} style={{ perspective: "1400px" }}>
      <div className="relative" style={{ transformStyle: "preserve-3d" }}>
        {/* Screen */}
        <div
          className="relative rounded-t-2xl rounded-b-[3px] border border-white/15 bg-[#1a1a3e] p-2.5 shadow-[0_40px_90px_-20px_rgba(167,139,250,0.4)]"
          style={{ transform: "rotateX(4deg)", transformOrigin: "bottom" }}
        >
          <div className="absolute left-1/2 top-1 z-10 h-1.5 w-8 -translate-x-1/2 rounded-full bg-[#0b1020]" />
          <div className="relative aspect-[14/9] overflow-hidden rounded-lg bg-[#0b1020]">{children}</div>
        </div>

        {/* Hinge line */}
        <div className="relative mx-auto h-[3px] w-[97%] bg-[#050711]" />

        {/* Keyboard deck — thin, foreshortened trapezoid receding away from camera */}
        <div
          className="relative mx-auto h-7 bg-gradient-to-b from-[#2c2c58] to-[#101026] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]"
          style={{
            width: "104%",
            marginLeft: "-2%",
            clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)",
          }}
        >
          {/* front lip notch, like a trackpad-lift cutout */}
          <div className="absolute bottom-0 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-t-full bg-[#0b1020]/70" />
        </div>
      </div>

      {/* Pedestal */}
      <div className="relative mx-auto mt-5 h-9 w-3/4 rounded-[8px] bg-gradient-to-b from-[#1a1a3e] to-[#0b1020]" />
      <div className="pointer-events-none absolute -bottom-10 left-1/6 right-1/6 h-12 rounded-full bg-[#a78bfa]/25 blur-3xl" />
    </div>
  );
}