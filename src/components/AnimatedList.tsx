"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface AnimatedListProps {
    /**
     * Items to animate sequentially.
     */
    children: React.ReactNode;
    /**
     * Delay in milliseconds between each item appearing.
     * @default 1000
     */
    delay?: number;
    /**
     * Additional CSS classes for the list container.
     */
    className?: string;
}

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            layout
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, originY: 0 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 40 }}
            className="mx-auto w-full"
        >
            {children}
        </motion.div>
    );
}

export const AnimatedList = React.memo(
    ({ children, delay = 1000, className }: AnimatedListProps) => {
        const [index, setIndex] = useState(0);
        const childrenArray = useMemo(
            () => React.Children.toArray(children),
            [children]
        );

        useEffect(() => {
            if (childrenArray.length <= 1) return;

            const timeout = setTimeout(() => {
                setIndex((prevIndex) => (prevIndex + 1) % childrenArray.length);
            }, delay);

            return () => clearTimeout(timeout);
        }, [index, delay, childrenArray.length]);

        const itemsToShow = useMemo(() => {
            return childrenArray.slice(0, index + 1).reverse();
        }, [index, childrenArray]);

        return (
            <div className={cn("flex flex-col items-center gap-4", className)}>
                <AnimatePresence>
                    {itemsToShow.map((item) => (
                        <AnimatedListItem
                            key={(item as React.ReactElement).key ?? undefined}
                        >
                            {item}
                        </AnimatedListItem>
                    ))}
                </AnimatePresence>
            </div>
        );
    }
);

AnimatedList.displayName = "AnimatedList";

export default AnimatedList;
