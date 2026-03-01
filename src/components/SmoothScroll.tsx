// @ts-nocheck
"use client";

import { ReactLenis } from "@studio-freight/react-lenis";

export default function SmoothScroll({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        // @ts-expect-error React 19 types mismatch with lenis
        < ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }
        }>
            {children}
        </ReactLenis >
    );
}
