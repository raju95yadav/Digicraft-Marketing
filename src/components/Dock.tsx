"use client";

import React, { createContext, useContext, useRef } from "react";
import {
    motion,
    type MotionValue,
    useMotionValue,
    useSpring,
    useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface DockProps {
    /**
     * Vertical alignment of icons inside the dock.
     * @default "middle"
     */
    direction?: "top" | "middle" | "bottom";
    /**
     * Maximum icon size (px) when hovered.
     * @default 60
     */
    magnification?: number;
    /**
     * Distance (px) from the cursor over which magnification applies.
     * @default 140
     */
    distance?: number;
    /**
     * Additional CSS classes for the dock container.
     */
    className?: string;
    children: React.ReactNode;
}

interface DockContextValue {
    mouseX: MotionValue<number>;
    magnification: number;
    distance: number;
}

const DockContext = createContext<DockContextValue | null>(null);

export const Dock = React.forwardRef<HTMLDivElement, DockProps>(
    (
        {
            className,
            children,
            magnification = 60,
            distance = 140,
            direction = "middle",
            ...props
        },
        ref
    ) => {
        const mouseX = useMotionValue(Infinity);

        const alignmentClass =
            direction === "top"
                ? "items-start"
                : direction === "bottom"
                  ? "items-end"
                  : "items-center";

        return (
            <DockContext.Provider value={{ mouseX, magnification, distance }}>
                <motion.div
                    ref={ref}
                    onMouseMove={(e) => mouseX.set(e.pageX)}
                    onMouseLeave={() => mouseX.set(Infinity)}
                    {...props}
                    className={cn(
                        "mx-auto flex h-[58px] w-max gap-2 rounded-2xl border border-indigo-500/25 bg-[#0B1120]/70 p-2 shadow-xl shadow-indigo-950/50 backdrop-blur-md",
                        alignmentClass,
                        className
                    )}
                >
                    {children}
                </motion.div>
            </DockContext.Provider>
        );
    }
);

Dock.displayName = "Dock";

export interface DockIconProps {
    /**
     * Base icon size (px) when not hovered.
     * @default 40
     */
    size?: number;
    /**
     * Override dock magnification for this icon.
     */
    magnification?: number;
    /**
     * Override dock distance for this icon.
     */
    distance?: number;
    className?: string;
    children?: React.ReactNode;
    onClick?: () => void;
}

export function DockIcon({
    size = 40,
    magnification: propMagnification,
    distance: propDistance,
    className,
    children,
    onClick,
}: DockIconProps) {
    const ref = useRef<HTMLDivElement>(null);
    const context = useContext(DockContext);
    const fallbackMouseX = useMotionValue(Infinity);

    const mouseX = context?.mouseX ?? fallbackMouseX;
    const magnification = propMagnification ?? context?.magnification ?? 60;
    const distance = propDistance ?? context?.distance ?? 140;

    const distanceCalc = useTransform(mouseX, (val: number) => {
        const bounds = ref.current?.getBoundingClientRect() ?? {
            x: 0,
            width: 0,
        };
        return val - bounds.x - bounds.width / 2;
    });

    const widthSync = useTransform(
        distanceCalc,
        [-distance, 0, distance],
        [size, magnification, size]
    );

    const width = useSpring(widthSync, {
        mass: 0.1,
        stiffness: 150,
        damping: 12,
    });

    return (
        <motion.div
            ref={ref}
            style={{ width, height: width }}
            onClick={onClick}
            className={cn(
                "flex aspect-square cursor-pointer items-center justify-center rounded-full border border-indigo-400/20 bg-indigo-500/10 text-slate-200 transition-colors hover:border-sky-400/50 hover:bg-indigo-500/20 hover:text-sky-300",
                className
            )}
        >
            {children}
        </motion.div>
    );
}

export function DockSeparator({ className }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={cn("mx-1 h-8 w-px bg-indigo-500/25", className)}
        />
    );
}

export default Dock;
