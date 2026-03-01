"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

const text = "We match traditional Japanese artisanship with modern wellness to bring you the purest, most vibrant matcha on earth. It’s not just tea, it’s a daily commitment to your mind and body.";

function Word({ children, progress, range }: { children: string; progress: MotionValue; range: [number, number] }) {
    const isGlow = useTransform(progress, range, [0, 1]);

    return (
        <span className="relative mr-3 mt-3 inline-block">
            <span className="absolute opacity-20">{children}</span>
            <motion.span
                style={{ opacity: isGlow }}
                className="text-glow text-[#50c878]" // Lime/bright green glowing text
            >
                {children}
            </motion.span>
        </span>
    );
}

export default function TextReveal() {
    const container = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start 0.8", "start 0.2"]
    });

    const words = text.split(" ");

    return (
        <section
            ref={container}
            className="h-[150vh] w-full bg-forest text-white/20 flex items-center justify-center px-6 md:px-32 relative z-10"
        >
            <div className="sticky top-1/4 max-w-5xl text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter leading-tight">
                {words.map((word, i) => {
                    const start = i / words.length;
                    const end = start + (1 / words.length);
                    return (
                        <Word key={i} progress={scrollYProgress} range={[start, end]}>
                            {word}
                        </Word>
                    );
                })}
            </div>
        </section>
    );
}
