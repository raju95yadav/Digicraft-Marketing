"use client";

import { motion } from "framer-motion";
import {
    ArrowRightIcon,
    ChatBubbleLeftRightIcon,
    CloudIcon,
    ComputerDesktopIcon,
    DevicePhoneMobileIcon,
    DeviceTabletIcon,
    GlobeAltIcon,
} from "@heroicons/react/24/outline";
import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import React, { useState } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface PlatformItem {
    id: number;
    name: string;
    icon: IconComponent;
    description: string;
    color: string;
    bgGradient: string;
    spanClass: string;
    techTags: string[];
    href: string;
}

const platforms: PlatformItem[] = [
    {
        id: 1,
        name: "Web Applications",
        icon: GlobeAltIcon,
        description:
            "Responsive web apps that run smoothly in every browser, tuned for speed, SEO, and a polished user experience.",
        color: "from-sky-500 to-indigo-500",
        bgGradient: "from-sky-500/15 via-indigo-500/10 to-transparent",
        spanClass: "lg:col-span-2",
        techTags: ["Next.js", "React", "TypeScript", "Tailwind"],
        href: "https://www.digicraft.one/services/web-development",
    },
    {
        id: 2,
        name: "Chatbots & AI",
        icon: ChatBubbleLeftRightIcon,
        description:
            "Conversational assistants and support bots that plug into your site or channels with smart handoffs and analytics.",
        color: "from-cyan-500 to-blue-500",
        bgGradient: "from-cyan-500/15 via-blue-500/10 to-transparent",
        spanClass: "lg:col-span-1",
        techTags: ["LLMs", "Webhooks", "RAG"],
        href: "https://www.digicraft.one/services/ai-ml",
    },
    {
        id: 3,
        name: "Android Apps",
        icon: DevicePhoneMobileIcon,
        description:
            "Native Android experiences with Material Design, offline modes, push notifications, and Play Store–ready builds.",
        color: "from-indigo-500 to-violet-500",
        bgGradient: "from-indigo-500/15 via-violet-500/10 to-transparent",
        spanClass: "lg:col-span-1",
        techTags: ["Kotlin", "Jetpack", "Play Store"],
        href: "https://www.digicraft.one/services/mobile-app-development",
    },
    {
        id: 4,
        name: "iOS Applications",
        icon: DeviceTabletIcon,
        description:
            "iPhone and iPad apps aligned with Apple HIG, iCloud sync, and App Store–friendly release workflows.",
        color: "from-violet-500 to-purple-500",
        bgGradient: "from-violet-500/15 via-purple-500/10 to-transparent",
        spanClass: "lg:col-span-1",
        techTags: ["SwiftUI", "iOS", "App Store"],
        href: "https://www.digicraft.one/services/mobile-app-development",
    },
    {
        id: 5,
        name: "Desktop Applications",
        icon: ComputerDesktopIcon,
        description:
            "Cross-platform desktop software for Windows, macOS, and Linux—with auto-updates and offline-first support.",
        color: "from-indigo-500 to-sky-500",
        bgGradient: "from-indigo-500/15 via-sky-500/10 to-transparent",
        spanClass: "lg:col-span-1",
        techTags: ["Electron", "Tauri", "Cross-Platform"],
        href: "https://www.digicraft.one/services",
    },
    {
        id: 6,
        name: "Cloud & APIs",
        icon: CloudIcon,
        description:
            "Secure integrations with AWS, Azure, or custom backends—REST, webhooks, and resilient data pipelines your products can rely on.",
        color: "from-blue-500 to-indigo-500",
        bgGradient: "from-blue-500/15 via-indigo-500/10 to-transparent",
        spanClass: "lg:col-span-3",
        techTags: ["AWS", "Docker", "REST & GraphQL", "CI/CD"],
        href: "https://www.digicraft.one/services/cloud-computing",
    },
];

function BentoPlatformCard({
    platform,
    index,
}: {
    platform: PlatformItem;
    index: number;
}) {
    const Icon = platform.icon;
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#0B1120]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-2xl hover:shadow-indigo-950/70 ${platform.spanClass}`}
        >
            {/* Subtle gradient background */}
            <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${platform.bgGradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
            />

            {/* Interactive cursor-following hover border/spotlight */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(360px circle at ${mousePos.x}px ${mousePos.y}px, rgba(56, 189, 248, 0.14), transparent 65%)`,
                }}
            />

            <div className="relative z-10">
                <div className="mb-4 flex items-center justify-between gap-3">
                    {/* Animated technology icon */}
                    <motion.div
                        whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                        transition={{ duration: 0.45 }}
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${platform.color} shadow-lg shadow-indigo-950/50 transition-transform duration-300 group-hover:scale-110`}
                    >
                        <Icon className="h-6 w-6 text-white" />
                    </motion.div>

                    <div className="flex flex-wrap justify-end gap-1.5">
                        {platform.techTags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-indigo-500/25 bg-[#030712]/70 px-2.5 py-0.5 text-[11px] font-medium text-sky-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <h3 className="mb-2 text-xl font-bold text-white transition-colors group-hover:text-sky-300">
                    {platform.name}
                </h3>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
                    {platform.description}
                </p>
            </div>

            <div className="relative z-10 mt-6 pt-2">
                <Link
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
                >
                    <span>Learn More</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
            </div>
        </motion.div>
    );
}

const Platforms = () => {
    return (
        <section className="relative overflow-hidden bg-[#030712] px-4 py-20">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] to-[#070b1e]/60" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_100%)]" />

            <div className="relative mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="mb-12 text-center"
                >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                        Ecosystem
                    </p>
                    <h2 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                        Platforms We Support
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 md:text-base">
                        From chatbots to the cloud—one team across web, mobile,
                        and desktop so your product ships everywhere your users
                        are.
                    </p>
                </motion.div>

                {/* Modern Bento Grid */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {platforms.map((platform, index) => (
                        <BentoPlatformCard
                            key={platform.id}
                            platform={platform}
                            index={index}
                        />
                    ))}
                </div>

                {/* Custom Solution Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    className="mt-14 text-center"
                >
                    <div className="rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-[#0B1120]/80 to-slate-950/50 p-8 backdrop-blur-md">
                        <h3 className="mb-3 text-2xl font-bold text-white">
                            Need a Custom Solution?
                        </h3>
                        <p className="mx-auto mb-6 max-w-2xl text-slate-400">
                            We also specialize in custom development for
                            specific platforms and requirements. Let&apos;s
                            discuss your unique needs and create a tailored
                            solution.
                        </p>
                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <Link
                                href={"https://www.digicraft.one/pricing"}
                                target="_blank"
                            >
                                <button className="cursor-pointer rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-8 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25">
                                    Get Custom Quote
                                </button>
                            </Link>
                            <Link
                                href={"https://www.digicraft.one/contact"}
                                target="_blank"
                            >
                                <button className="cursor-pointer rounded-full border border-indigo-400/60 px-8 py-4 font-semibold text-sky-300 transition-all hover:border-sky-400 hover:bg-indigo-500/15">
                                    Schedule Consultation
                                </button>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Platforms;
