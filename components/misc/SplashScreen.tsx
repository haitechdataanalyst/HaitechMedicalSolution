"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import Image from "next/image";

const LOGO_IN_MS = 380;
const SHUTTER_MS = 480;
const AUTO_OPEN_MS = 1300;

type Phase = "entering" | "idle" | "opening" | "done";

// useLayoutEffect on client fires synchronously before the browser paints.
// On the server it falls back to useEffect to suppress the SSR warning.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function SplashScreen() {
    // Start as "entering" so white panels are in the DOM from the very first render —
    // this prevents the page from flashing through before the component mounts.
    const [phase, setPhase] = useState<Phase>("entering");

    // scroll-lock
    useEffect(() => {
        if (phase === "done") return;
        const prev = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = prev;
        };
    }, [phase]);

    // unmount after shutter finishes
    useEffect(() => {
        if (phase !== "opening") return;
        const t = setTimeout(() => setPhase("done"), SHUTTER_MS + 120);
        return () => clearTimeout(t);
    }, [phase]);

    // Runs synchronously before the first paint on the client.
    // Return visits: sets phase → "done" (the inline script in app/layout.tsx also hides the server-rendered
    // splash from the first paint, via html.splash-seen).
    // Fresh visits:  panels stay; the logo's entrance is the CSS animation .splash-logo-in (globals.css), which
    // starts at first paint instead of waiting for hydration, so the logo is the page's LCP without a JS delay.
    useIsomorphicLayoutEffect(() => {
        if (sessionStorage.getItem("hms_splash")) {
            setPhase("done");
            return;
        }
        sessionStorage.setItem("hms_splash", "1");

        // Respect the user's OS-level motion preference outright rather than
        // just speeding up the CSS transition — they asked for less motion,
        // not a shorter wait for the same motion.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setPhase("done");
            return;
        }

        const t1 = setTimeout(() => setPhase((p) => (p === "entering" ? "idle" : p)), LOGO_IN_MS + 80);
        const t2 = setTimeout(() => setPhase((p) => (p === "idle" ? "opening" : p)), AUTO_OPEN_MS);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    const open = useCallback(() => {
        setPhase((p) => (p === "idle" || p === "entering" ? "opening" : p));
    }, []);

    if (phase === "done") return null;

    const isOpening = phase === "opening";

    return (
        <div
            data-splash
            className="fixed inset-0 z-[9999] cursor-pointer overflow-hidden"
            onClick={open}
            role="button"
            aria-label="Enter site"
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}
        >
            {/* ── Left shutter panel ── */}
            <div
                className="absolute inset-y-0 left-0 w-1/2 bg-white"
                style={{
                    transform: isOpening ? "translateX(-101%)" : "translateX(0)",
                    transition: isOpening ? `transform ${SHUTTER_MS}ms cubic-bezier(0.77,0,0.175,1)` : "none",
                    boxShadow: "3px 0 18px rgba(0,0,0,0.04)",
                    zIndex: 1,
                }}
            />

            {/* ── Right shutter panel ── */}
            <div
                className="absolute inset-y-0 right-0 w-1/2 bg-white"
                style={{
                    transform: isOpening ? "translateX(101%)" : "translateX(0)",
                    transition: isOpening ? `transform ${SHUTTER_MS}ms cubic-bezier(0.77,0,0.175,1)` : "none",
                    boxShadow: "-3px 0 18px rgba(0,0,0,0.04)",
                    zIndex: 1,
                }}
            />

            {/* ── Logo layer (above both panels) ── */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ zIndex: 2 }}>
                {/* Drop-shadow shell */}
                <div style={{ filter: "drop-shadow(0 10px 40px rgba(31,182,205,0.20)) drop-shadow(0 2px 12px rgba(0,0,0,0.07))" }}>
                    {/* Exit wrapper: fades and scales out as the shutters open */}
                    <div
                        style={{
                            opacity: isOpening ? 0 : 1,
                            transform: isOpening ? "scale(1.07)" : "scale(1)",
                            transition: isOpening ? `opacity ${Math.round(SHUTTER_MS * 0.45)}ms ease-in, transform ${Math.round(SHUTTER_MS * 0.45)}ms ease-in` : "none",
                        }}
                    >
                        {/* Entrance: CSS keyframes, so the logo paints from the server HTML without waiting for JS */}
                        <div className="splash-logo-in">
                            <Image
                                src="https://res.cloudinary.com/gwnakzdo/image/upload/v1793162552/haitech/brand/haitech/logo.webp"
                                alt="Haitech Medical Solutions"
                                width={480}
                                height={122}
                                priority
                                loading="eager"
                                fetchPriority="high"
                                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 440px, (min-width: 768px) 360px, (min-width: 640px) 280px, 200px"
                                className="h-auto w-[200px] sm:w-[280px] md:w-[360px] lg:w-[440px] xl:w-[480px]"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
