"use client";

import { motion } from "framer-motion";

const items = [
    {
        title: "The Source",
        desc: "Single-origin, shade-grown for 30 days in Uji, Japan.",
        img: "https://images.unsplash.com/photo-1594844390777-a8b27fcebce6?auto=format&fit=crop&q=80&w=1000",
        colSpan: "col-span-1 md:col-span-2",
    },
    {
        title: "The Whisk",
        desc: "100-prong bamboo chasen for perfect aeration.",
        img: "https://images.unsplash.com/photo-1595188804791-c6fe0bf5d2db?auto=format&fit=crop&q=80&w=600",
        colSpan: "col-span-1",
    },
    {
        title: "The Health",
        desc: "Sustained energy without the crash.",
        img: "https://images.unsplash.com/photo-1521997888043-49b4b420f188?auto=format&fit=crop&q=80&w=600",
        colSpan: "col-span-1 md:col-span-3",
    },
];

export default function BentoGrid() {
    return (
        <section className="py-24 px-6 md:px-32 bg-sage text-forest">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl md:text-7xl font-light tracking-tighter mb-16">
                    The Elements <br /> of Mastery
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {items.map((item, i) => (
                        <motion.div
                            key={item.title}
                            className={`relative overflow-hidden rounded-3xl h-[400px] md:h-[500px] group ${item.colSpan}`}
                            whileHover={{ scale: 0.98 }}
                            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                        >
                            <motion.div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{ backgroundImage: `url(${item.img})` }}
                                whileHover={{ scale: 1.1 }}
                                transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            <div className="absolute bottom-0 left-0 p-8 text-sage">
                                <h3 className="text-3xl font-light tracking-tight mb-2">
                                    {item.title}
                                </h3>
                                <p className="opacity-80 max-w-sm">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
