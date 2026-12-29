"use client";
import { ChevronDownIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import FallingStarsBg from "@/components/FallingStarsBg";
import ShimmerButton from "@/components/ShimmerButton";
import VariableLetterText from "@/components/VariableLetterText";

const GradientBlob = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -inset-[10px] opacity-25">
            <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600 rounded-full blur-3xl"
                animate={{
                    x: [0, 50, -50, 0],
                    y: [0, -50, 50, 0],
                    scale: [1, 1.1, 0.9, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />
            <motion.div
                className="absolute top-1/4 right-1/4 w-72 h-72 bg-sky-500 rounded-full blur-3xl"
                animate={{
                    x: [0, -70, 70, 0],
                    y: [0, 70, -70, 0],
                    scale: [1, 0.9, 1.1, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 1,
                }}
            />
            <motion.div
                className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-violet-600 rounded-full blur-3xl"
                animate={{
                    x: [0, 60, -60, 0],
                    y: [0, -60, 60, 0],
                    scale: [1, 1.1, 0.9, 1],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                    delay: 2,
                }}
            />
        </div>
    </div>
);

const Hero = () => {
    const textRef = useRef(null);
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1,
            },
        });

        tl.to(textRef.current, {
            y: 200,
            opacity: 0,
        });
    }, []);

    return (
        <div
            ref={sectionRef}
            className="h-screen relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#070b1e] to-[#030712]">
            <GradientBlob />
            <FallingStarsBg color="#FFF" count={200} />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.1)_0%,transparent_70%)]" />

            <div className="relative z-10 h-full flex items-center justify-center">
                <div className="text-center max-w-5xl px-4" ref={textRef}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="mb-8 flex items-center justify-center gap-2">
                        <SparklesIcon className="w-5 h-5 text-sky-400" />
                        <VariableLetterText
                            label="Welcome to the future"
                            fromFontVariationSettings="'wght' 400, 'opsz' 14"
                            toFontVariationSettings="'wght' 900, 'opsz' 48"
                            staggerDuration={0.025}
                            staggerFrom="center"
                            className="text-sky-300 font-roboto-flex tracking-wide"
                        />
                        <SparklesIcon className="w-5 h-5 text-sky-400" />
                    </motion.div>

                    <motion.h1
                        className="text-6xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-sky-300 via-indigo-400 to-violet-400 font-roboto-slab"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}>
                        Launch Before
                        <br />
                        You Blink
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}>
                        Save time and money with professional, pre-built assets
                        crafted for instant deployment and easy customization.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link href={"/marketplace"}>
                            <ShimmerButton
                                shimmerColor="#e0f2fe"
                                shimmerSize="2px"
                                shimmerDuration="3s"
                                borderRadius="100px"
                                background="linear-gradient(90deg, #6366f1, #8b5cf6, #0ea5e9)"
                                className="px-8 py-4 text-lg font-semibold shadow-lg shadow-indigo-500/25 hover:scale-105"
                            >
                                Marketplace
                            </ShimmerButton>
                        </Link>
                        <Link href={"/contact"}>
                            <ShimmerButton
                                shimmerColor="#38bdf8"
                                shimmerSize="2px"
                                shimmerDuration="3.5s"
                                borderRadius="100px"
                                background="rgba(11, 17, 32, 0.85)"
                                className="px-8 py-4 text-lg font-semibold text-sky-200 border-indigo-400/40 hover:scale-105"
                            >
                                Let&apos;s Connect
                            </ShimmerButton>
                        </Link>
                    </motion.div>
                </div>
            </div>

            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}>
                <ChevronDownIcon className="w-6 h-6 text-slate-400" />
            </motion.div>
        </div>
    );
};

export default Hero;
