"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
    BadgeCheck,
    ChevronLeft,
    ChevronRight,
    MessageSquarePlus,
    Quote,
    Star,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface TestimonialItem {
    id: string;
    name: string;
    role?: string;
    avatarUrl?: string;
    rating: number;
    review: string;
    productName?: string;
    verifiedPurchase?: boolean;
}

export interface TestimonialsProps {
    /**
     * Pass verified customer reviews from your backend/CMS.
     * No placeholder or synthetic reviews are generated.
     */
    testimonials?: TestimonialItem[];
    autoPlayMs?: number;
}

export default function Testimonials({
    testimonials = [],
    autoPlayMs = 6000,
}: TestimonialsProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(1);

    const hasReviews = testimonials.length > 0;

    useEffect(() => {
        if (testimonials.length <= 1) return;
        const timer = setInterval(() => {
            setDirection(1);
            setActiveIndex((prev) => (prev + 1) % testimonials.length);
        }, autoPlayMs);
        return () => clearInterval(timer);
    }, [testimonials.length, autoPlayMs]);

    const goTo = (nextIndex: number, dir: number) => {
        setDirection(dir);
        setActiveIndex(
            (nextIndex + testimonials.length) % testimonials.length
        );
    };

    const current = hasReviews ? testimonials[activeIndex] : null;

    return (
        <section className="relative overflow-hidden bg-[#030712] px-4 py-20">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] via-[#070b1e]/50 to-[#030712]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.07)_0%,transparent_70%)]" />

            <div className="relative mx-auto max-w-5xl">
                <div className="mb-12 text-center">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                        Verified Feedback
                    </p>
                    <h2 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                        Customer Reviews &amp; Testimonials
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 md:text-base">
                        Real feedback from verified DigiCraft Marketplace
                        buyers.
                    </p>
                </div>

                {hasReviews && current ? (
                    <div className="relative">
                        <div className="overflow-hidden rounded-2xl border border-indigo-500/25 bg-[#0B1120]/80 p-8 shadow-2xl shadow-indigo-950/60 backdrop-blur-xl md:p-10">
                            <AnimatePresence mode="wait" custom={direction}>
                                <motion.div
                                    key={current.id}
                                    custom={direction}
                                    initial={{
                                        opacity: 0,
                                        x: direction > 0 ? 40 : -40,
                                    }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{
                                        opacity: 0,
                                        x: direction > 0 ? -40 : 40,
                                    }}
                                    transition={{
                                        duration: 0.35,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="flex flex-col items-center text-center"
                                >
                                    <Quote className="mb-4 h-8 w-8 text-indigo-400/60" />

                                    {/* Star Rating */}
                                    <div
                                        className="mb-5 flex items-center gap-1"
                                        aria-label={`Rated ${current.rating} out of 5`}
                                    >
                                        {Array.from({ length: 5 }).map(
                                            (_, idx) => (
                                                <Star
                                                    key={idx}
                                                    className={`h-4 w-4 ${
                                                        idx <
                                                        Math.round(
                                                            current.rating
                                                        )
                                                            ? "fill-amber-400 text-amber-400"
                                                            : "text-slate-600"
                                                    }`}
                                                />
                                            )
                                        )}
                                    </div>

                                    {/* Review Text */}
                                    <p className="max-w-3xl text-base leading-relaxed text-slate-200 md:text-lg">
                                        &ldquo;{current.review}&rdquo;
                                    </p>

                                    {/* Customer Profile Photo + Name + Verified Badge */}
                                    <div className="mt-8 flex items-center gap-3.5">
                                        {current.avatarUrl ? (
                                            <img
                                                src={current.avatarUrl}
                                                alt={current.name}
                                                className="h-12 w-12 rounded-full border-2 border-indigo-400/50 object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-indigo-400/50 bg-gradient-to-br from-indigo-500 to-sky-500 text-sm font-bold text-white">
                                                {current.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")
                                                    .slice(0, 2)
                                                    .toUpperCase()}
                                            </div>
                                        )}

                                        <div className="text-left">
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-sm font-bold text-white">
                                                    {current.name}
                                                </span>
                                                {current.verifiedPurchase !==
                                                    false && (
                                                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                                                        <BadgeCheck className="h-3 w-3" />
                                                        Verified Purchase
                                                    </span>
                                                )}
                                            </div>
                                            {(current.role ||
                                                current.productName) && (
                                                <p className="text-xs text-slate-400">
                                                    {[
                                                        current.role,
                                                        current.productName,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(" • ")}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Carousel Controls */}
                        {testimonials.length > 1 && (
                            <div className="mt-6 flex items-center justify-center gap-4">
                                <button
                                    type="button"
                                    onClick={() => goTo(activeIndex - 1, -1)}
                                    aria-label="Previous testimonial"
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/80 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>

                                <div className="flex items-center gap-1.5">
                                    {testimonials.map((item, idx) => (
                                        <button
                                            key={item.id}
                                            type="button"
                                            aria-label={`View review ${idx + 1}`}
                                            onClick={() =>
                                                goTo(
                                                    idx,
                                                    idx > activeIndex ? 1 : -1
                                                )
                                            }
                                            className={`h-2 rounded-full transition-all ${
                                                idx === activeIndex
                                                    ? "w-6 bg-gradient-to-r from-indigo-400 to-sky-400"
                                                    : "w-2 bg-slate-700 hover:bg-slate-500"
                                            }`}
                                        />
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => goTo(activeIndex + 1, 1)}
                                    aria-label="Next testimonial"
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/80 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/70 p-8 text-center backdrop-blur-xl">
                        <MessageSquarePlus className="mx-auto mb-3 h-8 w-8 text-sky-400" />
                        <h3 className="text-lg font-semibold text-white">
                            Verified Customer Reviews Coming Soon
                        </h3>
                        <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                            We only publish authentic feedback from verified
                            purchases. Already launched with a DigiCraft asset?
                        </p>
                        <Link
                            href="/contact"
                            className="mt-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-5 py-2.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400 hover:bg-indigo-500/25"
                        >
                            Share Your Feedback
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
