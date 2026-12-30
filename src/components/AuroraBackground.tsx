"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface AuroraBackgroundProps
    extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    showRadialGradient?: boolean;
}

export function AuroraBackground({
    className,
    children,
    showRadialGradient = true,
    ...props
}: AuroraBackgroundProps) {
    return (
        <div
            className={cn(
                "relative flex flex-col items-center justify-center bg-[#030712] text-slate-50 transition-bg",
                className
            )}
            {...props}
        >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                    className={cn(
                        `[--dark-gradient:repeating-linear-gradient(100deg,#030712_0%,#030712_7%,transparent_10%,transparent_12%,#030712_16%)]
                        [--aurora:repeating-linear-gradient(100deg,#6366f1_10%,#8b5cf6_15%,#38bdf8_20%,#a5b4fc_25%,#4f46e5_30%)]
                        [background-image:var(--dark-gradient),var(--aurora)]
                        [background-size:300%,_200%]
                        [background-position:50%_50%,50%_50%]
                        filter blur-[10px]
                        after:content-[""] after:absolute after:inset-0
                        after:[background-image:var(--dark-gradient),var(--aurora)]
                        after:[background-size:200%,_100%]
                        after:animate-aurora after:[background-attachment:fixed] after:mix-blend-screen
                        pointer-events-none
                        absolute -inset-[10px] opacity-40 will-change-transform`,
                        showRadialGradient &&
                            `[mask-image:radial-gradient(ellipse_at_100%_0%,black_15%,transparent_75%)]`
                    )}
                />
            </div>
            {children}
        </div>
    );
}

export default AuroraBackground;
