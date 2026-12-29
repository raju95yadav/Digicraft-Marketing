"use client";

import React, { useCallback, useState } from "react";
import { motion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

export type StaggerFrom = "first" | "last" | "center" | number;

export interface VariableLetterTextProps {
    /**
     * The text string to split and animate letter-by-letter.
     */
    label: string;
    /**
     * The CSS font-variation-settings applied when the text is at rest.
     * @default "'wght' 400"
     */
    fromFontVariationSettings?: string;
    /**
     * The CSS font-variation-settings applied on hover.
     * @default "'wght' 900"
     */
    toFontVariationSettings?: string;
    /**
     * Delay (in seconds) between each consecutive letter's animation.
     * @default 0.03
     */
    staggerDuration?: number;
    /**
     * Origin index or position from which the stagger sequence initiates.
     * @default "first"
     */
    staggerFrom?: StaggerFrom;
    /**
     * Framer Motion transition configuration for each letter.
     * @default { type: "spring", duration: 0.7 }
     */
    transition?: Transition;
    /**
     * Additional CSS classes for the root wrapper element.
     */
    className?: string;
    /**
     * Optional click handler.
     */
    onClick?: () => void;
}

function getStaggerDelay(
    index: number,
    total: number,
    staggerDuration: number,
    staggerFrom: StaggerFrom
): number {
    if (staggerFrom === "first") {
        return index * staggerDuration;
    }
    if (staggerFrom === "last") {
        return (total - 1 - index) * staggerDuration;
    }
    if (staggerFrom === "center") {
        const center = (total - 1) / 2;
        return Math.abs(center - index) * staggerDuration;
    }
    const origin = Math.max(0, Math.min(total - 1, staggerFrom));
    return Math.abs(origin - index) * staggerDuration;
}

export function VariableLetterText({
    label,
    fromFontVariationSettings = "'wght' 400",
    toFontVariationSettings = "'wght' 900",
    staggerDuration = 0.03,
    staggerFrom = "first",
    transition = { type: "spring", duration: 0.7 },
    className,
    onClick,
}: VariableLetterTextProps) {
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = useCallback(() => setIsHovered(true), []);
    const handleMouseLeave = useCallback(() => setIsHovered(false), []);

    const letters = Array.from(label);

    return (
        <span
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            className={cn("inline-flex flex-wrap cursor-default", className)}
        >
            <span className="sr-only">{label}</span>
            {letters.map((char, index) => {
                const delay = getStaggerDelay(
                    index,
                    letters.length,
                    staggerDuration,
                    staggerFrom
                );

                return (
                    <motion.span
                        key={`${index}-${char}`}
                        aria-hidden="true"
                        className="inline-block whitespace-pre"
                        initial={{
                            fontVariationSettings: fromFontVariationSettings,
                        }}
                        animate={{
                            fontVariationSettings: isHovered
                                ? toFontVariationSettings
                                : fromFontVariationSettings,
                        }}
                        transition={{
                            ...transition,
                            delay,
                        }}
                    >
                        {char}
                    </motion.span>
                );
            })}
        </span>
    );
}

export default VariableLetterText;
