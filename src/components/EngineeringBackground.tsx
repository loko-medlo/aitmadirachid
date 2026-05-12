import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function EngineeringBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  
  // Create different scroll speeds for parallax effect
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 800]);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {/* Gear / Cog */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[10%] left-[5%] w-[30vw] max-w-[400px] opacity-[0.03] dark:opacity-[0.02]"
      >
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          viewBox="0 0 100 100" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1"
        >
          <circle cx="50" cy="50" r="30" />
          <circle cx="50" cy="50" r="20" strokeDasharray="4 4" />
          {/* Teeth */}
          {Array.from({ length: 8 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 45} 50 50)`}>
              <path d="M45 10 L55 10 L58 20 L42 20 Z" fill="currentColor" />
            </g>
          ))}
        </motion.svg>
      </motion.div>

      {/* Nodes / Graph / Operations Research */}
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[40%] right-[5%] w-[40vw] max-w-[500px] opacity-[0.04] dark:opacity-[0.02]"
      >
        <motion.svg
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          viewBox="0 0 200 200" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.5"
        >
          <path d="M50 50 L150 70 L120 150 L30 120 Z" strokeDasharray="2 4" />
          <path d="M50 50 L120 150" />
          <path d="M30 120 L150 70" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <circle cx="150" cy="70" r="4" fill="currentColor" />
          <circle cx="120" cy="150" r="4" fill="currentColor" />
          <circle cx="30" cy="120" r="4" fill="currentColor" />
        </motion.svg>
      </motion.div>

      {/* Normal Distribution / Six Sigma */}
      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-[10%] left-[15%] w-[25vw] max-w-[300px] opacity-[0.04] dark:opacity-[0.02]"
      >
        <motion.svg
          animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          viewBox="0 0 100 50" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1"
        >
          {/* Bell curve */}
          <path d="M0 40 Q 25 40 35 25 T 50 5 T 65 25 T 100 40" />
          {/* Sigma lines */}
          <line x1="50" y1="5" x2="50" y2="40" strokeDasharray="1 2" />
          <line x1="35" y1="25" x2="35" y2="40" strokeDasharray="1 2" />
          <line x1="65" y1="25" x2="65" y2="40" strokeDasharray="1 2" />
          <line x1="0" y1="40" x2="100" y2="40" />
        </motion.svg>
      </motion.div>
    </div>
  );
}
