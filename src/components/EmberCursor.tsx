import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";

const EmberCursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const rafRef = useRef<number | null>(null);

  const handleMove = useCallback((e: MouseEvent) => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      rafRef.current = null;
    });
  }, []);

  useEffect(() => {
    setIsTouch("ontouchstart" in window);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isTouch, handleMove]);

  if (isTouch) return null;

  return (
    <>
      {/* Main dot */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-primary pointer-events-none z-[9999]"
        animate={{ x: pos.x - 6, y: pos.y - 6, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
        style={{ boxShadow: "0 0 12px 4px hsl(16 100% 50% / 0.6), 0 0 30px 8px hsl(16 100% 50% / 0.2)" }}
      />
      {/* Trailing glow */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9998]"
        animate={{ x: pos.x - 16, y: pos.y - 16, opacity: visible ? 0.3 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, mass: 1 }}
        style={{
          background: "radial-gradient(circle, hsl(16 100% 50% / 0.4) 0%, transparent 70%)",
        }}
      />
    </>
  );
};

export default EmberCursor;
