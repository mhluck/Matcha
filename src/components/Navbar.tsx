"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MenuOverlay from "./MenuOverlay";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="fixed top-0 left-0 w-full p-6 mix-blend-difference z-40 flex justify-between items-center text-white"
            >
                <div className="font-sans text-xl tracking-widest uppercase cursor-pointer">
                    Mizu
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="uppercase tracking-widest text-sm hover:opacity-70 transition-opacity"
                >
                    {isOpen ? "Close" : "Menu"}
                </button>
            </motion.nav>

            <MenuOverlay isOpen={isOpen} setIsOpen={setIsOpen} />
        </>
    );
}
