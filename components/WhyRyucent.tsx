import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import './WhyRyucent.css';

const diffs = [
    "Built For Hard Problems",
    "Hardware + Software Expertise",
    "Hands-On Physical Assessment",
    "Rapid Prototyping Approach",
    "Edge AI Specialist",
    "Confidential Bespoke Solutions"
];

interface WhyRyucentProps {
    onVisibilityChange?: (hidden: boolean) => void;
}

const WhyRyucent: React.FC<WhyRyucentProps> = ({ onVisibilityChange }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const lastVisibilityRef = useRef(false);

    // Notify parent to hide navbar when section is active
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (onVisibilityChange) {
            const shouldHide = latest > 0.05 && latest < 0.98;
            if (shouldHide !== lastVisibilityRef.current) {
                lastVisibilityRef.current = shouldHide;
                onVisibilityChange(shouldHide);
            }
        }
    });

    // Cinematic Borders (Black) - Tightened timing
    const borderHeight = useTransform(scrollYProgress,
        [0, 0.08, 0.92, 1],
        ["0vh", "15vh", "15vh", "0vh"]
    );

    // Centered Title Animation ("Why Ryucent?") - Lengthened window
    const titleOpacity = useTransform(scrollYProgress, [0.03, 0.1, 0.2, 0.28], [0, 1, 1, 0]);
    const titleScale = useTransform(scrollYProgress, [0.03, 0.1, 0.2, 0.28], [0.8, 1, 1, 1.1]);

    // Background Watermark Animation
    const bgScale = useTransform(scrollYProgress, [0, 1], [0.95, 1.15]);
    const bgOpacity = useTransform(scrollYProgress, [0.1, 0.2, 0.8, 0.95], [0, 0.03, 0.03, 0]);

    // Items Animation Logic - Individual fade in/out with slide and scale
    const itemAnimations = diffs.map((_, i) => {
        const startWindow = 0.35; // Increased from 0.22 to create a gap after the title
        const endWindow = 0.98;
        const totalDuration = endWindow - startWindow;
        const step = totalDuration / diffs.length;

        const start = startWindow + (i * step);
        const midStart = start + (step * 0.25); // Faster entrance
        const midEnd = start + (step * 0.75);   // Longer plateau
        const end = start + step;

        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(
            scrollYProgress,
            [start, midStart, midEnd, end],
            [0, 1, 1, 0]
        );
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const scale = useTransform(
            scrollYProgress,
            [start, midStart, midEnd, end],
            [0.9, 1, 1, 0.95]
        );
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const y = useTransform(
            scrollYProgress,
            [start, midStart, midEnd, end],
            [40, 0, 0, -40]
        );
        return { opacity, scale, y };
    });

    return (
        <section ref={containerRef} className="relative h-[600vh] bg-white">
            {/* Background Texture & Grid */}
            <div className="sticky top-0 h-screen w-full pointer-events-none overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,white_100%)]" />

                {/* Background Watermark */}
                <motion.div
                    style={{ scale: bgScale, opacity: bgOpacity }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
                >
                    <span className="font-anton text-[40vw] text-black">RYUCENT</span>
                </motion.div>
            </div>

            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Cinematic Borders with Shadows */}
                <motion.div
                    style={{ height: borderHeight }}
                    className="fixed top-0 left-0 w-full bg-black z-50 shadow-[0_15px_40px_rgba(0,0,0,1)] pointer-events-none"
                />
                <motion.div
                    style={{ height: borderHeight }}
                    className="fixed bottom-0 left-0 w-full bg-black z-50 shadow-[0_-15px_40px_rgba(0,0,0,1)] pointer-events-none"
                />

                {/* Initial Centered Title */}
                <motion.div
                    style={{ opacity: titleOpacity, scale: titleScale }}
                    className="absolute z-10 text-center w-full px-4"
                >
                    <h2 className="font-anton text-5xl md:text-[12vw] text-black uppercase tracking-tighter leading-none drop-shadow-sm">
                        WHY RYUCENT?
                    </h2>
                </motion.div>

                {/* Sequential Items - Centered Absolutely */}
                <div className="relative z-10 w-full max-w-5xl px-6 flex items-center justify-center h-screen">
                    {diffs.map((diff, i) => (
                        <motion.div
                            key={i}
                            style={{
                                opacity: itemAnimations[i].opacity,
                                scale: itemAnimations[i].scale,
                                y: itemAnimations[i].y
                            }}
                            className="absolute flex flex-col items-center text-center pointer-events-none w-full px-4"
                        >
                            <motion.span
                                className="font-anton text-4xl md:text-6xl text-black/5 mb-6"
                            >
                                0{i + 1}
                            </motion.span>
                            <h3 className="font-anton text-5xl md:text-8xl uppercase tracking-tighter leading-[0.9] bg-gradient-to-r from-[#FF5A00] via-black to-[#FF5A00] bg-clip-text text-transparent animate-moving-gradient drop-shadow-sm">
                                {diff}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyRyucent;
