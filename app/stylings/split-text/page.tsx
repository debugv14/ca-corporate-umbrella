"use client";
import { motion, Variants } from "framer-motion";

const splitText = (text: string) => text.split("");

const letterVariants:Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.4, type: "spring" },
  }),
};

export function SplitHeading({ text }: { text: string }) {
  return (
    <motion.h2
      className="text-3xl sm:text-4xl font-bold text-[#32012F]"
      initial="hidden"
      animate="visible"
    >
      {splitText(text).map((char, i) => (
        <motion.span key={i} variants={letterVariants} custom={i}>
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.h2>
  );
}
