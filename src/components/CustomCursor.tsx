import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { damping: 25, stiffness: 350, mass: 0.4 });
  const sy = useSpring(y, { damping: 25, stiffness: 350, mass: 0.4 });
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement;
      const interactive = t.closest("a, button, [data-cursor]");
      if (interactive) {
        setHovering(true);
        setLabel(interactive.getAttribute("data-cursor"));
      } else {
        setHovering(false);
        setLabel(null);
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <>
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      >
        <motion.div
          animate={{
            width: hovering ? 64 : 12,
            height: hovering ? 64 : 12,
            backgroundColor: hovering ? "var(--ochre)" : "white",
          }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className="-translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-difference flex items-center justify-center text-[10px] uppercase tracking-widest text-cream font-medium"
        >
          {label}
        </motion.div>
      </motion.div>
    </>
  );
}
