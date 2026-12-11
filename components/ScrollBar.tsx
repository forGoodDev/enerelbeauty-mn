"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  return <motion.div className="scroll-bar" style={{ scaleX }} aria-hidden="true" />;
}
