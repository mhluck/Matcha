"use client";

import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

const links = [
    { title: "Home", href: "#" },
    { title: "Ritual", href: "#" },
    { title: "Shop", href: "#" },
    { title: "Journal", href: "#" },
];

export default function MenuOverlay({
    isOpen,
    setIsOpen,
}: {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                    animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
                    exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-0 z-30 bg-forest text-sage flex flex-col justify-center px-12 md:px-32"
                >
                    {/* Custom SVG filter for liquefy effect */}
                    <svg className="hidden">
                        <filter id="liquefy">
                            <feTurbulence
                                type="fractalNoise"
                                baseFrequency="0.015"
                                numOctaves="3"
                                result="warp"
                            />
                            <feDisplacementMap
                                xChannelSelector="R"
                                yChannelSelector="G"
                                scale="30"
                                in="SourceGraphic"
                                in2="warp"
                                className="liquefy-displacement"
                            />
                        </filter>
                    </svg>

                    <div className="flex flex-col space-y-4">
                        {links.map((link, i) => (
                            <motion.div
                                key={link.title}
                                initial={{ y: 50, opacity: 0, rotate: 5 }}
                                animate={{ y: 0, opacity: 1, rotate: 0 }}
                                exit={{ y: 20, opacity: 0 }}
                                transition={{
                                    delay: 0.2 + i * 0.1,
                                    duration: 0.8,
                                    ease: [0.76, 0, 0.24, 1],
                                }}
                                className="overflow-hidden"
                            >
                                <a
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={clsx(
                                        "text-6xl md:text-9xl font-light tracking-tighter inline-block cursor-pointer",
                                        "hover:text-white transition-colors duration-500",
                                        "hover:[filter:url(#liquefy)]"
                                    )}
                                >
                                    {link.title}
                                </a>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="absolute bottom-12 left-12 md:left-32 flex space-x-8 text-sm uppercase tracking-widest"
                    >
                        <a href="#" className="hover:opacity-70 transition-opacity">
                            Instagram
                        </a>
                        <a href="#" className="hover:opacity-70 transition-opacity">
                            Twitter
                        </a>
                        <a href="#" className="hover:opacity-70 transition-opacity">
                            Contact
                        </a>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
