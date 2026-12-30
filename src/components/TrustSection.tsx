"use client";

import NumberTicker from "@/components/NumberTicker";
import { motion } from "framer-motion";
import {
    CheckCircle2,
    FileText,
    Headphones,
    Lock,
    Package,
    RefreshCcw,
    ShieldCheck,
    ShoppingBag,
    Star,
    Users,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export interface TrustStats {
    productsCount?: number;
    customersCount?: number;
    purchasesCount?: number;
    satisfactionRating?: number;
}

const PAYMENT_BADGES = [
    "UPI & QR",
    "Cards & NetBanking",
    "256-Bit SSL",
    "Verified Invoice",
];

export default function TrustSection({ stats }: { stats?: TrustStats }) {
    const [liveProductCount, setLiveProductCount] = useState<number | null>(
        stats?.productsCount ?? null
    );

    useEffect(() => {
        if (typeof stats?.productsCount === "number") return;
        let cancelled = false;
        (async () => {
            try {
                const res = await fetch("/api/products");
                if (!res.ok) return;
                const data = await res.json();
                if (!cancelled && data?.success && Array.isArray(data.data)) {
                    setLiveProductCount(data.data.length);
                }
            } catch {
                // Leave null if DB is offline
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [stats?.productsCount]);

    const metricCards = [
        {
            label: "Products Available",
            value: liveProductCount,
            suffix: liveProductCount ? "+" : "",
            icon: Package,
            fallbackText: "Live Catalog",
        },
        {
            label: "Happy Customers",
            value: stats?.customersCount ?? null,
            suffix: stats?.customersCount ? "+" : "",
            icon: Users,
            fallbackText: "Verified Buyers",
        },
        {
            label: "Successful Purchases",
            value: stats?.purchasesCount ?? null,
            suffix: stats?.purchasesCount ? "+" : "",
            icon: ShoppingBag,
            fallbackText: "Instant Delivery",
        },
        {
            label: "Customer Satisfaction",
            value: stats?.satisfactionRating ?? 4.9,
            decimalPlaces: 1,
            suffix: "/5",
            icon: Star,
            fallbackText: "4.9/5",
        },
    ];

    return (
        <section className="relative overflow-hidden bg-[#030712] px-4 py-20">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] to-[#070b1e]/70" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_70%)]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-12 text-center">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                        Built on Trust
                    </p>
                    <h2 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                        Reliable Software, Transparent Policies
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 md:text-base">
                        Backed by DigiCraft Innovation Pvt. Ltd. with secure
                        checkout, clear licensing, and responsive engineering
                        support.
                    </p>
                </div>

                {/* Animated Metric Counters */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {metricCards.map((card, idx) => {
                        const Icon = card.icon;
                        return (
                            <motion.div
                                key={card.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.4,
                                    delay: idx * 0.08,
                                }}
                                className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/75 p-6 backdrop-blur-xl transition-all hover:border-sky-400/45"
                            >
                                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-sky-300">
                                    <Icon className="h-5 w-5" />
                                </div>
                                <div className="text-3xl font-bold text-white">
                                    {typeof card.value === "number" ? (
                                        <>
                                            <NumberTicker
                                                value={card.value}
                                                decimalPlaces={
                                                    card.decimalPlaces ?? 0
                                                }
                                            />
                                            <span className="text-sky-400">
                                                {card.suffix}
                                            </span>
                                        </>
                                    ) : (
                                        <span className="text-xl text-sky-300">
                                            {card.fallbackText}
                                        </span>
                                    )}
                                </div>
                                <p className="mt-1 text-sm text-slate-400">
                                    {card.label}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Secure Payments, Support & Policy Links */}
                <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {/* Secure Payment Badges */}
                    <div className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/70 p-6 backdrop-blur-xl">
                        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                            <Lock className="h-4 w-4 text-sky-400" />
                            <span>Secure Payments</span>
                        </div>
                        <p className="mb-4 text-xs text-slate-400">
                            Protected transactions with GST-compliant invoicing.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {PAYMENT_BADGES.map((badge) => (
                                <span
                                    key={badge}
                                    className="inline-flex items-center gap-1 rounded-full border border-indigo-500/25 bg-[#030712]/70 px-3 py-1 text-xs font-medium text-slate-200"
                                >
                                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                                    {badge}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Support Availability */}
                    <div className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/70 p-6 backdrop-blur-xl">
                        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                            <Headphones className="h-4 w-4 text-sky-400" />
                            <span>Support Availability</span>
                        </div>
                        <p className="mb-4 text-xs leading-relaxed text-slate-400">
                            Direct engineer assistance for setup, branding, and
                            deployment—Mon to Sat, 10 AM – 8 PM IST.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300"
                        >
                            <ShieldCheck className="h-4 w-4" />
                            Connect with Support →
                        </Link>
                    </div>

                    {/* Refund & Licensing Policy Links */}
                    <div className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/70 p-6 backdrop-blur-xl">
                        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                            <FileText className="h-4 w-4 text-sky-400" />
                            <span>Licensing &amp; Refund Policies</span>
                        </div>
                        <p className="mb-4 text-xs leading-relaxed text-slate-400">
                            Clear commercial licensing terms and transparent
                            refund guidelines before you buy.
                        </p>
                        <div className="flex flex-wrap gap-3 text-xs font-semibold">
                            <Link
                                href="/terms"
                                className="inline-flex items-center gap-1 text-sky-400 hover:underline"
                            >
                                <FileText className="h-3.5 w-3.5" />
                                Terms &amp; Licensing
                            </Link>
                            <Link
                                href="/privacy-policy"
                                className="inline-flex items-center gap-1 text-sky-400 hover:underline"
                            >
                                <ShieldCheck className="h-3.5 w-3.5" />
                                Privacy Policy
                            </Link>
                            <Link
                                href="/faq"
                                className="inline-flex items-center gap-1 text-sky-400 hover:underline"
                            >
                                <RefreshCcw className="h-3.5 w-3.5" />
                                Refund FAQ
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
