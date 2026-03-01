"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
    {
        quote: "The most vibrant, pure matcha I've ever experienced. It fundamentally changed my morning ritual.",
        author: "Elena R.",
        role: "Wellness Advocate",
    },
    {
        quote: "As a barista, I taste a lot of matcha. Mizu's umami profile is completely unmatched. Simply incredible.",
        author: "James T.",
        role: "Head Coffee Roaster",
    },
    {
        quote: "I used to get jitters from coffee. Since switching to Mizu, I have sustained, focused energy all day.",
        author: "Sarah M.",
        role: "Creative Director",
    },
];

export default function TestimonialSlider() {
    const [index, setIndex] = useState(0);

    // Auto-play
    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % testimonials.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
    const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="h-screen w-full bg-sage text-forest flex flex-col items-center justify-center relative overflow-hidden px-6 md:px-32">
            <div className="absolute top-24 uppercase tracking-widest text-sm opacity-50">
                Community Resonance
            </div>

            <div className="w-full max-w-4xl relative min-h-[400px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        exit={{ opacity: 0, x: -50, filter: "blur(10px)" }}
                        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                        className="text-center"
                    >
                        <h3 className="text-4xl md:text-6xl font-light tracking-tighter leading-tight mb-12">
                            &quot;{testimonials[index].quote}&quot;
                        </h3>
                        <div className="flex flex-col items-center">
                            <span className="text-lg uppercase tracking-widest block mb-2">{testimonials[index].author}</span>
                            <span className="text-sm opacity-60 uppercase tracking-wider">{testimonials[index].role}</span>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="absolute bottom-24 flex space-x-8">
                <button onClick={prev} className="hover:opacity-60 transition-opacity p-4">
                    <ArrowLeft size={32} strokeWidth={1} />
                </button>
                <button onClick={next} className="hover:opacity-60 transition-opacity p-4">
                    <ArrowRight size={32} strokeWidth={1} />
                </button>
            </div>
        </section>
    );
}
