"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

export default function SequenceScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, 240]);

    useEffect(() => {
        // Preload image objects into an array for instant canvas drawing
        const loadedImages: HTMLImageElement[] = [];
        for (let i = 1; i <= 240; i++) {
            const img = new Image();
            const num = i.toString().padStart(3, "0");
            img.src = `/sequence/ezgif-frame-${num}.jpg`;
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (!canvasRef.current || images.length === 0) return;

        const ctx = canvasRef.current.getContext("2d");
        if (!ctx) return;

        const imgIndex = Math.floor(latest) - 1;
        const img = images[imgIndex];

        if (img && img.complete) {
            // Clear and draw maintaining aspect ratio or filling the screen
            const canvas = canvasRef.current;
            const cw = canvas.width;
            const ch = canvas.height;
            const iw = img.width;
            const ih = img.height;

            // Calculate scale to "object-cover" the canvas
            const scale = Math.max(cw / iw, ch / ih);
            const x = cw / 2 - (iw * scale) / 2;
            const y = ch / 2 - (ih * scale) / 2;

            ctx.clearRect(0, 0, cw, ch);
            ctx.drawImage(img, x, y, iw * scale, ih * scale);
        }
    });

    // Handle canvas resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Trigger a re-draw on resize manually if needed, 
                // but scroll will fix it on next tick.
            }
        };
        handleResize(); // Set initial size
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div ref={containerRef} className="relative h-[500vh] w-full bg-[#E5EADF]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full object-cover" />
            </div>

            {/* Render Text Overlays Here over the sticky canvas */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">

                {/* 0% Section (Top of the 500vh) */}
                <section className="h-screen w-full flex flex-col items-center justify-center text-forest px-6">
                    <h1 className="text-6xl md:text-9xl font-light tracking-tighter text-center">
                        Mizu Matcha
                    </h1>
                    <p className="mt-4 text-xl tracking-widest uppercase opacity-80">
                        The Art of Stillness
                    </p>
                </section>

                {/* Space them out according to scroll height (500vh). 
            30% of 500vh is 150vh down, center it with h-screen padding.
        */}
                <section className="absolute top-[130vh] md:top-[150vh] left-0 w-full px-12 md:px-32 flex justify-start items-center h-screen pointer-events-none">
                    <h2 className="text-4xl md:text-6xl max-w-lg font-light tracking-tight text-forest drop-shadow-sm text-glow">
                        Hand-picked in Uji, <br /> Stone-ground to Perfection
                    </h2>
                </section>

                {/* 60% Header */}
                <section className="absolute top-[280vh] md:top-[300vh] left-0 w-full px-12 md:px-32 flex justify-end items-center h-screen pointer-events-none">
                    <h2 className="text-4xl md:text-6xl max-w-lg text-right font-light tracking-tight text-forest drop-shadow-sm text-glow">
                        Experience the <br /> Umami Surge
                    </h2>
                </section>

                {/* 90% - 100% CTA */}
                <section className="absolute top-[400vh] md:top-[420vh] left-0 w-full flex flex-col justify-center items-center h-screen pointer-events-auto">
                    <h2 className="text-5xl md:text-8xl font-light tracking-tighter text-forest mb-12">
                        Elevate Your Ritual
                    </h2>
                    <button className="px-10 py-5 bg-forest text-sage text-sm tracking-widest uppercase rounded-full hover:bg-opacity-90 transition-all hover:scale-105 transform">
                        Shop Now
                    </button>
                </section>
            </div>
        </div>
    );
}
