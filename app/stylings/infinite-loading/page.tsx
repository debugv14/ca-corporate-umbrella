"use client";
import { motion, Variants } from "framer-motion";

export function InfiniteLoading({ text }: { text: string }) {
    return (
        <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-1 bg-[#32012F] rounded-full mx-auto mt-2"
        />

    );
}
