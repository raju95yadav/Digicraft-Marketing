"use client";

import { fetchAPI } from "@/lib/api";
import { CardBody, CardContainer, CardItem } from "@/components/Card3D";
import {
    ArrowRight,
    BookOpen,
    Bot,
    Briefcase,
    LayoutTemplate,
    type LucideIcon,
    Rocket,
    ShoppingCart,
    Smartphone,
    Sparkles,
    Tag,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Category {
    _id: string;
    name: string;
    slug: string;
    productCount?: number;
}

interface CategoryMeta {
    icon: LucideIcon;
    description: string;
    gradient: string;
    accent: string;
}

const FALLBACK_CATEGORIES: Category[] = [
    { _id: "cat-ecom", name: "E-Commerce", slug: "ecommerce", productCount: 12 },
    { _id: "cat-landing", name: "Business & SaaS", slug: "landing", productCount: 18 },
    { _id: "cat-portfolio", name: "Portfolio", slug: "portfolio", productCount: 9 },
    { _id: "cat-blog", name: "Blog & CMS", slug: "blog", productCount: 7 },
    { _id: "cat-custom", name: "Custom Solutions", slug: "custom", productCount: 5 },
];

function getCategoryMeta(slug: string, name: string): CategoryMeta {
    const hay = `${slug} ${name}`.toLowerCase();
    if (
        hay.includes("ecommerce") ||
        hay.includes("commerce") ||
        hay.includes("shop") ||
        hay.includes("store") ||
        hay.includes("cart")
    ) {
        return {
            icon: ShoppingCart,
            description:
                "Complete online storefronts with checkout, inventory, and payment gateways.",
            gradient: "from-indigo-500/20 via-violet-500/10 to-sky-500/20",
            accent: "from-indigo-500 to-sky-500",
        };
    }
    if (
        hay.includes("portfolio") ||
        hay.includes("personal") ||
        hay.includes("resume")
    ) {
        return {
            icon: Briefcase,
            description:
                "Sleek personal, agency, and creative showcases built to convert clients.",
            gradient: "from-sky-500/20 via-cyan-500/10 to-indigo-500/20",
            accent: "from-sky-500 to-indigo-500",
        };
    }
    if (hay.includes("blog") || hay.includes("content") || hay.includes("cms")) {
        return {
            icon: BookOpen,
            description:
                "SEO-optimized editorial platforms, magazines, and headless CMS setups.",
            gradient: "from-violet-500/20 via-purple-500/10 to-indigo-500/20",
            accent: "from-violet-500 to-indigo-500",
        };
    }
    if (
        hay.includes("landing") ||
        hay.includes("page") ||
        hay.includes("saas") ||
        hay.includes("startup") ||
        hay.includes("business")
    ) {
        return {
            icon: LayoutTemplate,
            description:
                "High-converting SaaS and startup launchpads ready for instant deployment.",
            gradient: "from-indigo-500/20 via-sky-500/10 to-cyan-500/20",
            accent: "from-indigo-500 to-cyan-400",
        };
    }
    if (
        hay.includes("chat") ||
        hay.includes("bot") ||
        hay.includes("ai") ||
        hay.includes("ml")
    ) {
        return {
            icon: Bot,
            description:
                "AI-powered assistants, automation dashboards, and smart workflows.",
            gradient: "from-cyan-500/20 via-indigo-500/10 to-violet-500/20",
            accent: "from-cyan-400 to-violet-500",
        };
    }
    if (hay.includes("mobile") || hay.includes("app") || hay.includes("ios")) {
        return {
            icon: Smartphone,
            description:
                "Cross-platform mobile experiences crafted for speed and usability.",
            gradient: "from-blue-500/20 via-indigo-500/10 to-sky-500/20",
            accent: "from-blue-500 to-sky-400",
        };
    }
    if (hay.includes("offer") || hay.includes("deal") || hay.includes("sale")) {
        return {
            icon: Tag,
            description:
                "Limited-time bundles and discounted pre-built software deals.",
            gradient: "from-violet-500/20 via-indigo-500/10 to-sky-500/20",
            accent: "from-violet-500 to-sky-400",
        };
    }
    if (hay.includes("launch") || hay.includes("rocket")) {
        return {
            icon: Rocket,
            description:
                "Browse the full catalog of ready-to-launch digital products.",
            gradient: "from-sky-500/20 via-indigo-500/15 to-violet-500/20",
            accent: "from-sky-400 via-indigo-500 to-violet-500",
        };
    }
    return {
        icon: Sparkles,
        description:
            "Bespoke full-stack templates and tailored software solutions.",
        gradient: "from-indigo-500/20 via-violet-500/15 to-sky-500/20",
        accent: "from-indigo-500 to-violet-500",
    };
}

export default function CategoryDealShortcuts() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const list = await fetchAPI<Category[]>(
                    "/categories?counts=true"
                );
                if (!cancelled) {
                    setCategories(
                        list.length > 0 ? list : FALLBACK_CATEGORIES
                    );
                }
            } catch {
                if (!cancelled) setCategories(FALLBACK_CATEGORIES);
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#030712] px-4 py-14 md:py-20">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] via-[#070b1e]/50 to-[#030712]" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_70%)]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-12 text-center">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                        Shop by category
                    </p>
                    <h2 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                        Jump into deals that fit you
                    </h2>
                    <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 md:text-base">
                        Explore curated software categories—pick one to open the
                        marketplace pre-filtered for your stack.
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div
                                key={i}
                                className="h-48 animate-pulse rounded-2xl border border-indigo-500/15 bg-[#0B1120]/55"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.map((category, index) => {
                            const meta = getCategoryMeta(
                                category.slug,
                                category.name
                            );
                            const Icon = meta.icon;
                            const href = `/products?q=${encodeURIComponent(category.slug)}`;
                            const isFeatured = index === 0;

                            return (
                                <Link
                                    key={category._id}
                                    href={href}
                                    className={`block ${
                                        isFeatured ? "sm:col-span-2 lg:col-span-2" : ""
                                    }`}
                                >
                                    <CardContainer className="w-full h-full">
                                        <CardBody className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#0B1120]/75 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/50 hover:shadow-2xl hover:shadow-indigo-950/70">
                                            {/* Gradient background layer */}
                                            <div
                                                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${meta.gradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
                                            />

                                            {/* Animated glowing border sweep on hover */}
                                            <div
                                                aria-hidden="true"
                                                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                                                style={{
                                                    background:
                                                        "linear-gradient(120deg, rgba(56,189,248,0.35), rgba(99,102,241,0.15), rgba(139,92,246,0.35))",
                                                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                                                    WebkitMask:
                                                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                                                    maskComposite: "exclude",
                                                    WebkitMaskComposite: "xor",
                                                    padding: "1px",
                                                }}
                                            />

                                            <div className="relative z-10 flex items-start justify-between gap-4">
                                                <CardItem translateZ="40">
                                                    <div
                                                        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${meta.accent} text-white shadow-lg shadow-indigo-950/50 transition-transform duration-300 group-hover:scale-110`}
                                                    >
                                                        <Icon className="h-6 w-6" />
                                                    </div>
                                                </CardItem>

                                                <CardItem translateZ="30">
                                                    <span className="inline-flex items-center rounded-full border border-indigo-400/30 bg-[#030712]/70 px-3 py-1 text-xs font-semibold text-sky-300 backdrop-blur-md">
                                                        {typeof category.productCount ===
                                                            "number" &&
                                                        category.productCount >
                                                            0
                                                            ? `${category.productCount} products`
                                                            : "Explore"}
                                                    </span>
                                                </CardItem>
                                            </div>

                                            <div className="relative z-10 mt-6">
                                                <CardItem translateZ="45">
                                                    <h3 className="text-xl font-bold text-slate-50 transition-colors group-hover:text-sky-300">
                                                        {category.name}
                                                    </h3>
                                                </CardItem>
                                                <CardItem translateZ="30">
                                                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                                                        {meta.description}
                                                    </p>
                                                </CardItem>
                                            </div>

                                            <div className="relative z-10 mt-5 flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                                                <span>Browse category</span>
                                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                                            </div>
                                        </CardBody>
                                    </CardContainer>
                                </Link>
                            );
                        })}

                        {/* All Deals Bento Card */}
                        <Link href="/products" className="block">
                            <CardContainer className="w-full h-full">
                                <CardBody className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-indigo-950/60 via-[#0B1120]/80 to-sky-950/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/60 hover:shadow-2xl hover:shadow-indigo-950/70">
                                    <div className="relative z-10 flex items-start justify-between">
                                        <CardItem translateZ="40">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 via-indigo-500 to-violet-500 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                                <Rocket className="h-6 w-6" />
                                            </div>
                                        </CardItem>
                                        <CardItem translateZ="30">
                                            <span className="inline-flex items-center rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-300">
                                                Full Catalog
                                            </span>
                                        </CardItem>
                                    </div>

                                    <div className="relative z-10 mt-6">
                                        <CardItem translateZ="45">
                                            <h3 className="text-xl font-bold text-slate-50 transition-colors group-hover:text-sky-300">
                                                All Deals
                                            </h3>
                                        </CardItem>
                                        <CardItem translateZ="30">
                                            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                                                View every pre-built solution,
                                                template, and custom package in
                                                the marketplace.
                                            </p>
                                        </CardItem>
                                    </div>

                                    <div className="relative z-10 mt-5 flex items-center gap-1.5 text-xs font-semibold text-sky-400">
                                        <span>Explore marketplace</span>
                                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                                    </div>
                                </CardBody>
                            </CardContainer>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
