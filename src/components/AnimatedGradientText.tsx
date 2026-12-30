"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface AnimatedGradientTextProps {
    children: React.ReactNode;
    className?: string;
}

export function AnimatedGradientText({
    children,
    className,
}: AnimatedGradientTextProps) {
    return (
        <span
            className={cn(
                "inline-block bg-gradient-to-r from-sky-300 via-indigo-400 to-violet-400 bg-clip-text text-transparent animate-gradient-pan",
                className
            )}
        >
            {children}
        </span>
    );
}

export default AnimatedGradientText;
