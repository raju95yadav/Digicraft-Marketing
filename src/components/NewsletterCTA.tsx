"use client";

import AnimatedGradientText from "@/components/AnimatedGradientText";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    CheckCircle2,
    Loader2,
    Mail,
    Sparkles,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import {
    FaGithub,
    FaInstagram,
    FaLinkedinIn,
    FaWhatsapp,
} from "react-icons/fa";
import { toast } from "sonner";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SOCIAL_LINKS = [
    {
        name: "GitHub",
        href: "https://github.com/digicraft-one",
        icon: FaGithub,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/company/digicraft-tech",
        icon: FaLinkedinIn,
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/digicraft_technologies",
        icon: FaInstagram,
    },
    {
        name: "WhatsApp",
        href: "https://api.whatsapp.com/send/?phone=%2B918299797516&text=Can+I+get+more+information+about+this+%3F&type=phone_number",
        icon: FaWhatsapp,
    },
];

export default function NewsletterCTA() {
    const [email, setEmail] = useState("");
    const [agreed, setAgreed] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [status, setStatus] = useState<"idle" | "loading" | "success">(
        "idle"
    );

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = email.trim();

        if (!trimmed) {
            setError("Please enter your email address.");
            return;
        }
        if (!EMAIL_REGEX.test(trimmed)) {
            setError("Please enter a valid email address.");
            return;
        }
        if (!agreed) {
            setError("Please accept the privacy notice to subscribe.");
            return;
        }

        setError(null);
        setStatus("loading");

        // Simulate async submission cleanly
        await new Promise((resolve) => setTimeout(resolve, 750));

        setStatus("success");
        setEmail("");
        toast.success("Subscribed! You'll receive new releases & deals.");
    };

    return (
        <section className="relative overflow-hidden bg-[#030712] px-4 py-20">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-[#0B1120] via-[#131b3a] to-[#0B1120] p-8 shadow-2xl shadow-indigo-950/70 md:p-14"
                >
                    {/* Attractive gradient CTA background glows */}
                    <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
                    <div className="pointer-events-none absolute right-10 top-8 hidden text-sky-300/40 md:block">
                        <Sparkles className="h-10 w-10" />
                    </div>

                    <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                        {/* Left: Animated Heading + Copy + Socials */}
                        <div className="lg:col-span-6">
                            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
                                <Mail className="h-3.5 w-3.5" />
                                Newsletter &amp; Release Alerts
                            </div>

                            <motion.h2
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: 0.1 }}
                                className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
                            >
                                Stay{" "}
                                <AnimatedGradientText>
                                    up to Date
                                </AnimatedGradientText>
                            </motion.h2>

                            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 md:text-base">
                                Get notified when we launch new pre-built
                                software templates, flash deals, and UI kits. No
                                spam—just high-signal product updates.
                            </p>

                            {/* Social Media Links */}
                            <div className="mt-6 flex items-center gap-3">
                                <span className="text-xs font-medium text-slate-400">
                                    Follow us:
                                </span>
                                <div className="flex items-center gap-2">
                                    {SOCIAL_LINKS.map((social) => {
                                        const Icon = social.icon;
                                        return (
                                            <a
                                                key={social.name}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={social.name}
                                                className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-500/25 bg-[#030712]/70 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-sky-300"
                                            >
                                                <Icon className="h-4 w-4" />
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Right: Email Input with Validation + Subscribe Button + Privacy Notice */}
                        <div className="lg:col-span-6">
                            <form
                                onSubmit={handleSubmit}
                                noValidate
                                className="space-y-3"
                            >
                                <label
                                    htmlFor="newsletter-email"
                                    className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                                >
                                    Email Address
                                </label>

                                <div className="flex flex-col gap-3 sm:flex-row">
                                    <div className="relative flex-1">
                                        <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400/80" />
                                        <input
                                            id="newsletter-email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                if (error) setError(null);
                                                if (status === "success")
                                                    setStatus("idle");
                                            }}
                                            placeholder="you@company.com"
                                            className="h-12 w-full rounded-full border border-indigo-500/30 bg-[#030712]/80 pl-11 pr-4 text-sm text-white placeholder-slate-400 backdrop-blur-md transition-all focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === "loading"}
                                        className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-7 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:shadow-indigo-500/50 disabled:cursor-not-allowed disabled:opacity-70"
                                    >
                                        {status === "loading" ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Subscribing...
                                            </>
                                        ) : status === "success" ? (
                                            <>
                                                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                                                Subscribed
                                            </>
                                        ) : (
                                            <>
                                                Subscribe
                                                <ArrowUpRight className="h-4 w-4" />
                                            </>
                                        )}
                                    </button>
                                </div>

                                {error && (
                                    <p
                                        role="alert"
                                        className="text-xs font-medium text-rose-400"
                                    >
                                        {error}
                                    </p>
                                )}

                                {/* Proper Privacy Notice */}
                                <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs text-slate-400">
                                    <input
                                        type="checkbox"
                                        checked={agreed}
                                        onChange={(e) => {
                                            setAgreed(e.target.checked);
                                            if (error) setError(null);
                                        }}
                                        className="mt-0.5 h-4 w-4 rounded border-indigo-500/40 bg-[#030712] accent-indigo-500"
                                    />
                                    <span>
                                        I agree to receive product updates and
                                        accept the{" "}
                                        <Link
                                            href="/privacy-policy"
                                            className="text-sky-400 hover:underline"
                                        >
                                            Privacy Policy
                                        </Link>{" "}
                                        and{" "}
                                        <Link
                                            href="/terms"
                                            className="text-sky-400 hover:underline"
                                        >
                                            Terms of Service
                                        </Link>
                                        . You can unsubscribe anytime.
                                    </span>
                                </label>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
