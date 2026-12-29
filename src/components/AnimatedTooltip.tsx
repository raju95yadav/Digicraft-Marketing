"use client";

import React, { useState } from "react";
import {
    AnimatePresence,
    motion,
    useMotionValue,
    useSpring,
    useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface AnimatedTooltipItem {
    id: number | string;
    name: string;
    designation: string;
    image: string;
}

export interface AnimatedTooltipProps {
    /**
     * List of items to render with animated hover tooltips.
     */
    items: AnimatedTooltipItem[];
    /**
     * Additional CSS classes for the outer container.
     */
    className?: string;
}

export function AnimatedTooltip({ items, className }: AnimatedTooltipProps) {
    const [hoveredIndex, setHoveredIndex] = useState<number | string | null>(
        null
    );
    const springConfig = { stiffness: 100, damping: 5 };
    const x = useMotionValue(0);

    const rotate = useSpring(
        useTransform(x, [-100, 100], [-45, 45]),
        springConfig
    );
    const translateX = useSpring(
        useTransform(x, [-100, 100], [-50, 50]),
        springConfig
    );

    const handleMouseMove = (event: React.MouseEvent<HTMLImageElement>) => {
        const halfWidth = event.currentTarget.offsetWidth / 2;
        x.set(event.nativeEvent.offsetX - halfWidth);
    };

    return (
        <div className={cn("flex flex-row items-center", className)}>
            {items.map((item) => (
                <div
                    key={item.id}
                    className="group relative -mr-4"
                    onMouseEnter={() => setHoveredIndex(item.id)}
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    <AnimatePresence mode="popLayout">
                        {hoveredIndex === item.id && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                        type: "spring",
                                        stiffness: 260,
                                        damping: 10,
                                    },
                                }}
                                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                                style={{
                                    translateX,
                                    rotate,
                                    whiteSpace: "nowrap",
                                }}
                                className="absolute -top-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center rounded-lg border border-indigo-500/30 bg-[#0B1120]/95 px-4 py-2 text-xs shadow-xl shadow-indigo-950/60 backdrop-blur-md"
                            >
                                <div className="absolute inset-x-10 -bottom-px z-30 h-px w-[20%] bg-gradient-to-r from-transparent via-indigo-400 to-transparent" />
                                <div className="absolute -bottom-px left-10 z-30 h-px w-[40%] bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
                                <div className="relative z-30 text-sm font-bold text-slate-50">
                                    {item.name}
                                </div>
                                <div className="text-xs text-sky-300/90">
                                    {item.designation}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <img
                        onMouseMove={handleMouseMove}
                        height={100}
                        width={100}
                        src={item.image}
                        alt={item.name}
                        className="relative !m-0 h-14 w-14 rounded-full border-2 border-indigo-400/50 object-cover object-top !p-0 transition duration-500 group-hover:z-30 group-hover:scale-105 group-hover:border-sky-400"
                    />
                </div>
            ))}
        </div>
    );
}

export default AnimatedTooltip;
