"use client";

import {
    CheckBadgeIcon,
    ChevronDownIcon,
    RocketLaunchIcon,
    ShieldCheckIcon,
    SparklesIcon,
} from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef } from "react";
import AnimatedGradientText from "@/components/AnimatedGradientText";
import AuroraBackground from "@/components/AuroraBackground";
import { CardBody, CardContainer, CardItem } from "@/components/Card3D";
import FallingStarsBg from "@/components/FallingStarsBg";
import ShimmerButton from "@/components/ShimmerButton";
import VariableLetterText from "@/components/VariableLetterText";

const PREVIEW_CARDS = [
    {
        badge: "Best Seller",
        category: "E-Commerce",
        title: "Modern Storefront Pro",
        price: "₹2,499",
        originalPrice: "₹4,999",
        highlights: ["Next.js + Stripe", "Admin Dashboard", "SEO Optimized"],
        gradient: "from-indigo-500/25 via-violet-500/15 to-sky-500/25",
    },
    {
        badge: "Editor's Choice",
        category: "SaaS & CMS",
        title: "Business Launchpad",
        price: "₹1,499",
        originalPrice: "₹2,999",
        highlights: ["Instant Deploy", "Custom Branding", "Mobile Ready"],
        gradient: "from-sky-500/25 via-indigo-500/15 to-violet-500/25",
    },
];

const TRUST_ITEMS = [
    { icon: RocketLaunchIcon, label: "Instant Deployment" },
    { icon: ShieldCheckIcon, label: "Production-Ready Code" },
    { icon: CheckBadgeIcon, label: "4.9/5 Rated Assets" },
];

function RevealWord({
    text,
    delayOffset = 0,
    className,
}: {
    text: string;
    delayOffset?: number;
    className?: string;
}) {
    const words = text.split(" ");
    return (
        <span className={className}>
            {words.map((word, idx) => (
                <motion.span
                    key={`${word}-${idx}`}
                    initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{
                        duration: 0.6,
                        delay: delayOffset + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block mr-[0.25em] last:mr-0"
                >
                    {word}
                </motion.span>
            ))}
        </span>
    );
}

const Hero = () => {
    const textRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLDivElement>(null);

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
            y: 120,
            opacity: 0,
        });

        return () => {
            tl.kill();
        };
    }, []);

    const handleScrollDown = () => {
        if (sectionRef.current?.nextElementSibling) {
            sectionRef.current.nextElementSibling.scrollIntoView({
                behavior: "smooth",
            });
        }
    };

    return (
        <div
            ref={sectionRef}
            className="relative min-h-screen overflow-hidden bg-[#030712]"
        >
            <AuroraBackground className="min-h-screen w-full">
                {/* Subtle interactive/particle starfield */}
                <FallingStarsBg color="#FFF" count={160} className="opacity-75" />

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)]" />

                <div
                    ref={textRef}
                    className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 pt-24 pb-20 sm:px-6 lg:px-8"
                >
                    <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
                        {/* Left Column: Readable Heading + Animated Reveal + CTAs + Trust */}
                        <div className="text-center lg:col-span-7 lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-[#0B1120]/70 px-4 py-1.5 backdrop-blur-md"
                            >
                                <SparklesIcon className="h-4 w-4 text-sky-400" />
                                <VariableLetterText
                                    label="Welcome to the future"
                                    fromFontVariationSettings="'wght' 400, 'opsz' 14"
                                    toFontVariationSettings="'wght' 900, 'opsz' 48"
                                    staggerDuration={0.025}
                                    staggerFrom="center"
                                    className="font-roboto-flex text-sm tracking-wide text-sky-300"
                                />
                                <SparklesIcon className="h-4 w-4 text-sky-400" />
                            </motion.div>

                            <h1 className="mb-6 font-roboto-slab text-5xl font-bold leading-[1.08] tracking-tight text-slate-50 sm:text-6xl lg:text-7xl">
                                <RevealWord text="Launch Before" delayOffset={0.1} />
                                <br />
                                <motion.span
                                    initial={{
                                        opacity: 0,
                                        y: 24,
                                        filter: "blur(8px)",
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        filter: "blur(0px)",
                                    }}
                                    transition={{
                                        duration: 0.7,
                                        delay: 0.3,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="inline-block"
                                >
                                    <AnimatedGradientText>
                                        You Blink
                                    </AnimatedGradientText>
                                </motion.span>
                            </h1>

                            <motion.p
                                className="mx-auto mb-8 max-w-xl text-lg text-slate-300 sm:text-xl lg:mx-0"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.45 }}
                            >
                                Save time and money with professional, pre-built
                                assets crafted for instant deployment and easy
                                customization.
                            </motion.p>

                            {/* Immediately visible CTA buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.55 }}
                                className="flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
                            >
                                <Link href="/products">
                                    <ShimmerButton
                                        shimmerColor="#e0f2fe"
                                        shimmerSize="2px"
                                        shimmerDuration="3s"
                                        borderRadius="100px"
                                        background="linear-gradient(90deg, #6366f1, #8b5cf6, #0ea5e9)"
                                        className="px-8 py-4 text-base font-semibold shadow-lg shadow-indigo-500/30 hover:scale-105"
                                    >
                                        Explore Marketplace
                                    </ShimmerButton>
                                </Link>
                                <Link href="/contact">
                                    <ShimmerButton
                                        shimmerColor="#38bdf8"
                                        shimmerSize="2px"
                                        shimmerDuration="3.5s"
                                        borderRadius="100px"
                                        background="rgba(11, 17, 32, 0.85)"
                                        className="border-indigo-400/40 px-8 py-4 text-base font-semibold text-sky-200 hover:scale-105"
                                    >
                                        Let&apos;s Connect
                                    </ShimmerButton>
                                </Link>
                            </motion.div>

                            {/* Small trust indicators below CTA */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.7 }}
                                className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400 sm:text-sm lg:justify-start"
                            >
                                {TRUST_ITEMS.map(({ icon: Icon, label }) => (
                                    <div
                                        key={label}
                                        className="flex items-center gap-1.5"
                                    >
                                        <Icon className="h-4 w-4 text-sky-400" />
                                        <span>{label}</span>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Right Column: Floating 3D Product Preview Cards */}
                        <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-center lg:gap-5">
                            {PREVIEW_CARDS.map((card, index) => (
                                <motion.div
                                    key={card.title}
                                    initial={{ opacity: 0, x: 30, y: 15 }}
                                    animate={{
                                        opacity: 1,
                                        x: 0,
                                        y: [0, index === 0 ? -8 : 8, 0],
                                    }}
                                    transition={{
                                        opacity: {
                                            duration: 0.7,
                                            delay: 0.4 + index * 0.15,
                                        },
                                        x: {
                                            duration: 0.7,
                                            delay: 0.4 + index * 0.15,
                                        },
                                        y: {
                                            duration: 5 + index,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        },
                                    }}
                                    className={
                                        index === 0
                                            ? "w-full max-w-sm self-start"
                                            : "w-full max-w-sm self-end"
                                    }
                                >
                                    <CardContainer className="w-full">
                                        <CardBody className="group/card relative w-full rounded-2xl border border-indigo-400/25 bg-[#0B1120]/80 p-5 shadow-2xl shadow-indigo-950/60 backdrop-blur-xl transition-colors hover:border-sky-400/50">
                                            <div
                                                className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${card.gradient} opacity-40`}
                                            />
                                            <div className="relative flex items-center justify-between gap-2">
                                                <CardItem
                                                    translateZ="35"
                                                    className="text-xs font-semibold uppercase tracking-wider text-sky-400"
                                                >
                                                    {card.category}
                                                </CardItem>
                                                <CardItem
                                                    translateZ="45"
                                                    className="rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 px-2.5 py-0.5 text-[11px] font-bold text-white"
                                                >
                                                    {card.badge}
                                                </CardItem>
                                            </div>

                                            <CardItem
                                                translateZ="55"
                                                className="relative mt-2 text-xl font-bold text-slate-50"
                                            >
                                                {card.title}
                                            </CardItem>

                                            <CardItem
                                                translateZ="40"
                                                className="relative mt-2 flex items-baseline gap-2"
                                            >
                                                <span className="text-2xl font-bold text-white">
                                                    {card.price}
                                                </span>
                                                <span className="text-xs text-slate-400 line-through">
                                                    {card.originalPrice}
                                                </span>
                                            </CardItem>

                                            <CardItem
                                                translateZ="30"
                                                className="relative mt-4 flex flex-wrap gap-2"
                                            >
                                                {card.highlights.map((item) => (
                                                    <span
                                                        key={item}
                                                        className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2 py-1 text-[11px] text-slate-300"
                                                    >
                                                        {item}
                                                    </span>
                                                ))}
                                            </CardItem>
                                        </CardBody>
                                    </CardContainer>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Smooth scroll-down indicator */}
                <motion.button
                    type="button"
                    onClick={handleScrollDown}
                    aria-label="Scroll down"
                    className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 cursor-pointer rounded-full border border-indigo-500/25 bg-[#0B1120]/60 p-2 text-slate-300 backdrop-blur-md transition-colors hover:border-sky-400/50 hover:text-sky-300"
                    animate={{ y: [0, 8, 0] }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <ChevronDownIcon className="h-5 w-5" />
                </motion.button>
            </AuroraBackground>
        </div>
    );
};

export default Hero;
