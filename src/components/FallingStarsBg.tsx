"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface FallingStarsBgProps {
    /**
     * Color of the stars in the starfield.
     * @default "#FFF"
     */
    color?: string;
    /**
     * Number of stars displayed in the animation.
     * @default 200
     */
    count?: number;
    /**
     * Additional CSS classes for the canvas element.
     */
    className?: string;
}

interface Star {
    x: number;
    y: number;
    z: number;
    speed: number;
}

function hexToRgb(hexStr: string): { r: number; g: number; b: number } {
    let hex = hexStr.replace(/^#/, "").trim();
    if (hex.length === 3) {
        hex = hex
            .split("")
            .map((char) => char + char)
            .join("");
    }
    const bigint = parseInt(hex, 16);
    if (Number.isNaN(bigint)) {
        return { r: 255, g: 255, b: 255 };
    }
    return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
    };
}

export function FallingStarsBg({
    color = "#FFF",
    count = 200,
    className,
}: FallingStarsBgProps) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationFrameId = 0;
        let perspective = 0;
        let stars: Star[] = [];

        const initStars = (width: number, height: number) => {
            stars = Array.from({ length: count }, () => ({
                x: (Math.random() - 0.5) * 2 * width,
                y: (Math.random() - 0.5) * 2 * height,
                z: Math.random() * width,
                speed: Math.random() * 5 + 2,
            }));
        };

        const resizeCanvas = () => {
            const width =
                canvas.parentElement?.clientWidth || window.innerWidth;
            const height =
                canvas.parentElement?.clientHeight || window.innerHeight;
            canvas.width = width;
            canvas.height = height;
            perspective = width / 2;
        };

        resizeCanvas();
        initStars(canvas.width, canvas.height);

        const handleResize = () => {
            resizeCanvas();
        };

        window.addEventListener("resize", handleResize);

        let resizeObserver: ResizeObserver | null = null;
        if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
            resizeObserver = new ResizeObserver(handleResize);
            resizeObserver.observe(canvas.parentElement);
        }

        const { r, g, b } = hexToRgb(color);

        const drawStar = (star: Star) => {
            const scale = perspective / (perspective + star.z);
            const x2d = canvas.width / 2 + star.x * scale;
            const y2d = canvas.height / 2 + star.y * scale;
            const size = Math.max(scale * 3, 0.5);

            // Sharp trail position based on speed and depth
            const prevScale =
                perspective / (perspective + star.z + star.speed * 15);
            const xPrev = canvas.width / 2 + star.x * prevScale;
            const yPrev = canvas.height / 2 + star.y * prevScale;

            ctx.save();

            // Glowing halo along the star & trail
            ctx.shadowBlur = Math.min(scale * 24, 35);
            ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${Math.min(scale * 0.9, 1)})`;

            // Sharp trailing line
            ctx.beginPath();
            ctx.moveTo(xPrev, yPrev);
            ctx.lineTo(x2d, y2d);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(scale * 0.85, 1)})`;
            ctx.lineWidth = size;
            ctx.lineCap = "round";
            ctx.stroke();

            // Bright star head
            ctx.beginPath();
            ctx.arc(x2d, y2d, size * 0.55, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(scale * 1.1, 1)})`;
            ctx.fill();

            ctx.restore();
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < stars.length; i++) {
                const star = stars[i];
                drawStar(star);

                // Move star closer to viewer
                star.z -= star.speed;

                // Reset star to the back when it passes the viewer
                if (star.z <= 0) {
                    star.z = canvas.width;
                    star.x = (Math.random() - 0.5) * 2 * canvas.width;
                    star.y = (Math.random() - 0.5) * 2 * canvas.height;
                }
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("resize", handleResize);
            resizeObserver?.disconnect();
            cancelAnimationFrame(animationFrameId);
        };
    }, [color, count]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-0 h-full w-full",
                className
            )}
        />
    );
}

export default FallingStarsBg;
