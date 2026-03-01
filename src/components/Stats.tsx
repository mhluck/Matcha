"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ from, to, suffixClassName, suffix }: { from: number; to: number; suffixClassName?: string; suffix?: string }) {
    const nodeRef = useRef<HTMLSpanElement>(null);
    const inView = useInView(nodeRef, { once: true, margin: "-100px" });

    useEffect(() => {
        if (inView) {
            const controls = animate(from, to, {
                duration: 2,
                ease: "easeOut",
                onUpdate(value) {
                    if (nodeRef.current) {
                        nodeRef.current.textContent = Math.round(value).toString() + (suffix || "");
                    }
                },
            });
            return () => controls.stop();
        }
    }, [from, to, inView, suffix]);

    return <span ref={nodeRef} className="tabular-nums" />;
}

export default function Stats() {
    return (
        <section className="py-32 px-6 md:px-32 bg-forest text-sage border-t border-white/10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 text-center">

                <div className="flex flex-col items-center">
                    <div className="text-7xl md:text-8xl font-light tracking-tighter text-glow text-[#50c878] mb-4">
                        <Counter from={0} to={100} suffix="%" />
                    </div>
                    <p className="text-xl tracking-widest uppercase opacity-70">Organic</p>
                </div>

                <div className="flex flex-col items-center">
                    <div className="text-7xl md:text-8xl font-light tracking-tighter text-glow text-[#50c878] mb-4">
                        <Counter from={0} to={137} suffix="x" />
                    </div>
                    <p className="text-xl tracking-widest uppercase opacity-70">Antioxidants</p>
                </div>

                <div className="flex flex-col items-center">
                    <div className="text-7xl md:text-8xl font-light tracking-tighter text-glow text-[#50c878] mb-4">
                        <Counter from={0} to={30} suffix="+" />
                    </div>
                    <p className="text-xl tracking-widest uppercase opacity-70">Days Shaded</p>
                </div>

            </div>
        </section>
    );
}
