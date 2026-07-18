import { motion } from "framer-motion";
import {
  SiReact,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiSocketdotio,
  SiTailwindcss,
  SiFastapi,
  SiGooglegemini,
  SiSupabase,
  SiJavascript,
  SiGit,
  SiCplusplus,
  SiOpenjdk,
  SiDocker,
  SiVercel,
  SiExpress,
} from "react-icons/si";

const ICONS = [
  { Icon: SiReact, color: "#61DAFB", top: "6%", left: "8%", size: 34, delay: 0 },
  { Icon: SiNodedotjs, color: "#5FA04E", top: "18%", left: "82%", size: 30, delay: 0.6 },
  { Icon: SiPython, color: "#3776AB", top: "62%", left: "5%", size: 32, delay: 1.1 },
  { Icon: SiMongodb, color: "#47A248", top: "78%", left: "88%", size: 28, delay: 0.3 },
  { Icon: SiPostgresql, color: "#4169E1", top: "4%", left: "45%", size: 26, delay: 1.4 },
  { Icon: SiRedis, color: "#FF4438", top: "88%", left: "20%", size: 26, delay: 0.8 },
  { Icon: SiSocketdotio, color: "#e5e7eb", top: "38%", left: "92%", size: 26, delay: 1.8 },
  { Icon: SiTailwindcss, color: "#38BDF8", top: "50%", left: "3%", size: 28, delay: 0.5 },
  { Icon: SiFastapi, color: "#009688", top: "10%", left: "65%", size: 26, delay: 1.2 },
  { Icon: SiGooglegemini, color: "#8E75FF", top: "70%", left: "48%", size: 28, delay: 0.2 },
  { Icon: SiSupabase, color: "#3ECF8E", top: "30%", left: "20%", size: 28, delay: 1.6 },
  { Icon: SiJavascript, color: "#F7DF1E", top: "82%", left: "62%", size: 26, delay: 0.9 },
  { Icon: SiGit, color: "#F05032", top: "22%", left: "35%", size: 24, delay: 1.3 },
  { Icon: SiCplusplus, color: "#00599C", top: "58%", left: "75%", size: 26, delay: 0.4 },
  { Icon: SiOpenjdk, color: "#437291", top: "8%", left: "22%", size: 26, delay: 1.7 },
  { Icon: SiDocker, color: "#2496ED", top: "44%", left: "55%", size: 26, delay: 1.0 },
  { Icon: SiVercel, color: "#e5e7eb", top: "92%", left: "40%", size: 24, delay: 0.7 },
  { Icon: SiExpress, color: "#e5e7eb", top: "65%", left: "32%", size: 24, delay: 1.5 },
];

export default function FloatingIcons() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.16]">
      {ICONS.map(({ Icon, color, top, left, size, delay }, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ top, left }}
          animate={{ y: [0, -14, 0], rotate: [0, 6, 0] }}
          transition={{
            duration: 6 + (i % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
        >
          <Icon size={size} color={color} />
        </motion.div>
      ))}
    </div>
  );
}
