"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
    const [progress, setProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        let mounted = true;
        const totalFrames = 240;
        let loadedFrames = 0;

        // We preload all images to ensure the canvas scroll is perfectly smooth
        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            const frameNumber = i.toString().padStart(3, "0");
            img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;
            img.onload = () => {
                if (!mounted) return;
                loadedFrames++;
                setProgress(Math.round((loadedFrames / totalFrames) * 100));
                if (loadedFrames === totalFrames) {
                    setTimeout(() => setIsLoaded(true), 500); // small delay to show 100%
                }
            };
            img.onerror = () => {
                if (!mounted) return;
                // If an image fails, we still increment so we don't get stuck
                loadedFrames++;
                setProgress(Math.round((loadedFrames / totalFrames) * 100));
                if (loadedFrames === totalFrames) {
                    setTimeout(() => setIsLoaded(true), 500);
                }
            };
        }

        return () => {
            mounted = false;
        };
    }, []);

    return (
        <AnimatePresence>
            {!isLoaded && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: "-100%" }}
                    transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-sage text-forest"
                >
                    {/* Matcha Bowl SVG SVG */}
                    <div className="relative w-32 h-32 mb-8">
                        {/* Outline */}
                        <svg
                            viewBox="0 0 100 100"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="absolute inset-0 w-full h-full"
                        >
                            <path d="M10 30 Q 50 100 90 30" strokeLinecap="round" />
                            <line x1="10" y1="30" x2="90" y2="30" strokeLinecap="round" />
                        </svg>

                        {/* Filling liquid */}
                        <svg
                            viewBox="0 0 100 100"
                            className="absolute inset-0 w-full h-full"
                            style={{
                                clipPath: `polygon(0% ${100 - progress}%, 100% ${100 - progress
                                    }%, 100% 100%, 0% 100%)`,
                                transition: "clip-path 0.1s ease-out",
                            }}
                        >
                            <path d="M10 30 Q 50 100 90 30" fill="#1A3626" />
                        </svg>
                    </div>

                    <div className="flex flex-col items-center">
                        <motion.div
                            className="text-6xl font-light tracking-tighter"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            {progress}%
                        </motion.div>
                        <motion.div
                            className="mt-2 text-sm uppercase tracking-widest"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            Preparing the ritual
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
