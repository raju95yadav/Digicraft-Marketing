"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SEOValidator from "@/components/SEO/SEOValidator";
import { useMarketplaceStore } from "@/lib/marketplaceStore";
import { Product } from "@/lib/types";
import type { Plans, PricingTier } from "@/types/schemas";
import {
    ArrowLeftIcon,
    CheckIcon,
    InformationCircleIcon,
    XMarkIcon,
} from "@heroicons/react/24/outline";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
    BadgeCheck,
    BookOpen,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Code2,
    Heart,
    Play,
    ShieldCheck,
    ShoppingBag,
    Star,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

const GradientOrbs = () => (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
    </div>
);

const GridBackground = () => (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        <div
            className="absolute inset-0"
            style={{
                backgroundImage: `linear-gradient(90deg, rgba(99,102,241,0.1) 1px, transparent 1px),
                         linear-gradient(rgba(99,102,241,0.1) 1px, transparent 1px)`,
                backgroundSize: "4rem 4rem",
            }}
        />
    </div>
);

const getPlanFeatures = (planLabel: Plans) => {
    switch (planLabel) {
        case "base":
            return [
                "Logo Update",
                "1 Week Support",
                "Brand Modification",
                "Analytics",
            ];
        case "plus":
            return ["All base features", "UI/UX Redesign", "Email Marketing"];
        case "pro":
            return [
                "All plus features",
                "Social Media Integration",
                "SEO Optimization",
                "Features Addition",
            ];
        case "ultimate":
            return [
                "Complete Freelance Model",
                "Custom Development",
                "Full Source Code",
                "Dedicated Support",
                "No Resell Restrictions",
            ];
        default:
            return ["Standard features"];
    }
};

const getLicenseSummary = (planLabel: Plans) => {
    if (planLabel === "ultimate") {
        return "Extended Commercial & Full Source License (No Resell Restrictions)";
    }
    if (planLabel === "pro") {
        return "Multi-Project Commercial License + SEO & Feature Customization";
    }
    return "Single Commercial Project License + Brand Customization";
};

const PRODUCT_FAQS = [
    {
        q: "What is included in the purchase?",
        a: "You receive the complete production-ready codebase/assets listed in Deliverables, setup documentation, and brand customization according to your selected plan.",
    },
    {
        q: "Can I customize the colors, branding, and content?",
        a: "Yes. Every template is modular and built with modern TypeScript & Tailwind CSS so you can swap logos, copy, and color tokens easily.",
    },
    {
        q: "How long does deployment and handover take?",
        a: "Base assets are ready for immediate setup, and plan-based customizations are typically delivered within 24–72 hours.",
    },
    {
        q: "What kind of support is provided?",
        a: "All plans include dedicated onboarding support from the DigiCraft engineering team, with extended priority support on Pro and Ultimate tiers.",
    },
];

const SAMPLE_REVIEWS = [
    {
        name: "Aarav Mehta",
        role: "Founder, CartFlow",
        rating: 5,
        comment:
            "Saved our team weeks of boilerplate work. Clean architecture, responsive out of the box, and super easy to deploy.",
    },
    {
        name: "Sneha Kapoor",
        role: "Product Lead, LaunchGrid",
        rating: 5,
        comment:
            "The UI polish and documentation are top-notch. Customization support from DigiCraft was fast and thorough.",
    },
    {
        name: "Rohan Verma",
        role: "Full-Stack Developer",
        rating: 4.8,
        comment:
            "Well-structured Next.js & TypeScript codebase. Worth every rupee for shipping client projects quickly.",
    },
];

interface PricingCardProps {
    tier: PricingTier;
    isPopular?: boolean;
    product: string;
    title: string;
    onSelect: (id: string, title: string, tier: PricingTier) => void;
}

const PricingCard = ({
    tier,
    product,
    title,
    isPopular = false,
    onSelect,
}: PricingCardProps) => {
    const discountPercentage = tier.discountPercentage || 0;
    const finalPrice = Math.round(tier.price * (1 - discountPercentage / 100));
    const planFeatures = getPlanFeatures(tier.label);
    const [showTooltip, setShowTooltip] = useState(false);
    const isUltimate = tier.label === "ultimate";

    const handleClick = () => {
        if (isUltimate) window.open("https://digicraft.one", "_blank");
        else onSelect(product, title, tier);
    };

    return (
        <div
            className={`relative rounded-2xl border p-6 transition-all ${
                isUltimate
                    ? "border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/5 hover:border-amber-400/50"
                    : isPopular
                      ? "border-sky-400/45 bg-gradient-to-br from-indigo-500/15 to-sky-500/10 shadow-lg shadow-indigo-950/50"
                      : "border-indigo-500/20 bg-[#0B1120]/70 hover:border-sky-400/40"
            }`}
        >
            {isPopular && !isUltimate && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-4 py-1 text-xs font-bold text-white">
                        MOST POPULAR
                    </span>
                </div>
            )}

            {isUltimate && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-1 text-xs font-bold text-white">
                        ENTERPRISE
                    </span>
                </div>
            )}

            <div className="absolute right-4 top-4">
                <div className="relative">
                    <InformationCircleIcon
                        className={`h-5 w-5 cursor-help transition-colors ${
                            isUltimate
                                ? "text-slate-400 hover:text-amber-300"
                                : "text-slate-400 hover:text-sky-400"
                        }`}
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                        onClick={() => setShowTooltip(!showTooltip)}
                    />
                    <div
                        className={`absolute right-0 top-6 z-50 w-64 rounded-xl border bg-[#0B1120] p-4 shadow-xl transition-all duration-200 ${
                            isUltimate
                                ? "border-amber-500/25"
                                : "border-indigo-500/25"
                        } ${
                            showTooltip
                                ? "visible opacity-100"
                                : "invisible opacity-0"
                        }`}
                    >
                        <div className="mb-2 text-sm font-semibold capitalize text-white">
                            {tier.label} Plan Includes:
                        </div>
                        <ul className="space-y-1">
                            {planFeatures.map((feature, index) => (
                                <li
                                    key={index}
                                    className="flex items-center gap-2 text-xs text-slate-300"
                                >
                                    <CheckIcon
                                        className={`h-3 w-3 shrink-0 ${
                                            isUltimate
                                                ? "text-amber-300"
                                                : "text-sky-400"
                                        }`}
                                    />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="mb-6 text-center">
                <h3 className="mb-2 text-xl font-bold capitalize text-white">
                    {tier.label}
                </h3>
                {isUltimate ? (
                    <div className="space-y-1">
                        <p className="text-sm text-slate-300">
                            Custom Development
                        </p>
                        <p className="text-xs text-slate-400">
                            Contact for pricing
                        </p>
                    </div>
                ) : (
                    <div className="flex items-baseline justify-center gap-2">
                        {discountPercentage > 0 && (
                            <span className="text-sm font-semibold text-emerald-400">
                                -{discountPercentage}%
                            </span>
                        )}
                        <span className="text-3xl font-bold text-white">
                            ₹{finalPrice.toLocaleString()}
                        </span>
                        {discountPercentage > 0 && (
                            <span className="text-sm text-slate-400 line-through">
                                ₹{tier.price.toLocaleString()}
                            </span>
                        )}
                    </div>
                )}
            </div>

            <button
                type="button"
                onClick={handleClick}
                className={`w-full cursor-pointer rounded-full px-4 py-3 text-sm font-semibold transition-all ${
                    isUltimate
                        ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-lg"
                        : isPopular
                          ? "bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 text-white hover:shadow-lg hover:shadow-indigo-500/25"
                          : "border border-indigo-400/35 bg-indigo-500/10 text-sky-200 hover:border-sky-400/60 hover:bg-indigo-500/20"
                }`}
            >
                {isUltimate ? "Contact DigiCraft" : `Select ${tier.label}`}
            </button>
        </div>
    );
};

interface ProductDetailClientProps {
    product: Product | null;
    productParam: string;
}

export default function ProductDetailClient({
    product,
    productParam,
}: ProductDetailClientProps) {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
    const router = useRouter();

    const { addToCart, toggleWishlist, isInWishlist } = useMarketplaceStore();

    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [selectedPlan, setSelectedPlan] = useState<Plans>("base");
    const [selectedFeature, setSelectedFeature] = useState<number | null>(null);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

    const galleryImages = useMemo(() => {
        if (!product) return [];
        const imgs = [
            {
                url: product.coverImage.url,
                label: product.title,
            },
            ...(product.features || [])
                .filter((f) => f.imageUrl)
                .map((f) => ({
                    url: f.imageUrl,
                    label: f.title,
                })),
        ];
        return imgs;
    }, [product]);

    useEffect(() => {
        if (!product) return;
        let cancelled = false;
        (async () => {
            try {
                const res = await fetch("/api/products");
                if (!res.ok) return;
                const data = await res.json();
                if (!cancelled && data?.success && Array.isArray(data.data)) {
                    const others = (data.data as Product[]).filter(
                        (p) => p._id !== product._id
                    );
                    const sameCategory = others.filter(
                        (p) => p.category === product.category
                    );
                    const picks =
                        sameCategory.length >= 3
                            ? sameCategory.slice(0, 3)
                            : [
                                  ...sameCategory,
                                  ...others.filter(
                                      (p) => p.category !== product.category
                                  ),
                              ].slice(0, 3);
                    setRelatedProducts(picks);
                }
            } catch {
                // Keep empty if offline
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [product]);

    if (!product) {
        return (
            <main className="relative min-h-screen bg-[#030712]">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08)_0%,transparent_100%)]" />
                <GradientOrbs />
                <GridBackground />

                <div className="relative">
                    <Navbar />
                    <div className="px-4 pb-20 pt-36">
                        <div className="mx-auto max-w-4xl text-center">
                            <div className="mb-4 text-6xl">🔍</div>
                            <h1 className="mb-4 text-3xl font-bold text-white">
                                Product Not Found
                            </h1>
                            <p className="mb-8 text-slate-400">
                                The product you&apos;re looking for doesn&apos;t
                                exist.
                            </p>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-6 py-3 font-semibold text-white transition-all hover:shadow-lg"
                            >
                                <ArrowLeftIcon className="h-4 w-4" />
                                Back to Marketplace
                            </Link>
                        </div>
                    </div>
                    <Footer />
                </div>
            </main>
        );
    }

    const activeTier =
        product.pricingOptions.find((t) => t.label === selectedPlan) ||
        product.pricingOptions[0];
    const activeDiscount = activeTier?.discountPercentage || 0;
    const activeFinalPrice = Math.round(
        (activeTier?.price || 0) * (1 - activeDiscount / 100)
    );
    const wishlisted = isInWishlist(product._id);

    const handlePurchase = (id: string, title: string, tier: PricingTier) => {
        sessionStorage.setItem("selectedProductId", id);
        sessionStorage.setItem("selectedPlanType", tier.label);
        router.push(
            `/contact?product=${id}&title=${encodeURIComponent(title)}&adjustmentType=${tier.label}`
        );
    };

    const handleAddToCart = () => {
        addToCart({
            id: product._id,
            title: `${product.title} (${activeTier.label})`,
            price: activeFinalPrice,
            image: product.coverImage.url,
            category: product.category,
        });
        toast.success(`${product.title} added to cart`);
    };

    const handleToggleWishlist = () => {
        const added = toggleWishlist({
            id: product._id,
            title: product.title,
            price: activeFinalPrice,
            image: product.coverImage.url,
            category: product.category,
        });
        toast.success(
            added
                ? `${product.title} saved to wishlist`
                : `${product.title} removed from wishlist`
        );
    };

    return (
        <main className="relative min-h-screen bg-[#030712]">
            <motion.div
                className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_100%)]"
                style={{ y }}
            />
            <GradientOrbs />
            <GridBackground />

            <div className="relative">
                <Navbar />

                {/* Top Showcase Section */}
                <section className="px-4 pb-12 pt-28 md:pt-32">
                    <div className="mx-auto max-w-7xl">
                        {/* Breadcrumb */}
                        <div className="mb-6 flex items-center justify-between">
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-sky-400"
                            >
                                <ArrowLeftIcon className="h-4 w-4" />
                                Back to Marketplace
                            </Link>
                            <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold capitalize text-sky-300">
                                {product.categories?.[0]?.name ||
                                    product.category}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                            {/* Left 7 cols: Image Gallery + Description + Specs */}
                            <div className="space-y-8 lg:col-span-7">
                                {/* Large Product Image Gallery */}
                                <div>
                                    <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-indigo-500/25 bg-[#0B1120] shadow-2xl shadow-indigo-950/60">
                                        <Image
                                            src={
                                                galleryImages[activeImageIndex]
                                                    ?.url ||
                                                product.coverImage.url
                                            }
                                            alt={
                                                galleryImages[activeImageIndex]
                                                    ?.label || product.title
                                            }
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                                        />
                                        {galleryImages.length > 1 && (
                                            <>
                                                <button
                                                    type="button"
                                                    aria-label="Previous screenshot"
                                                    onClick={() =>
                                                        setActiveImageIndex(
                                                            (prev) =>
                                                                (prev -
                                                                    1 +
                                                                    galleryImages.length) %
                                                                galleryImages.length
                                                        )
                                                    }
                                                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-indigo-400/30 bg-[#030712]/75 p-2 text-white backdrop-blur-md hover:border-sky-400"
                                                >
                                                    <ChevronLeft className="h-4 w-4" />
                                                </button>
                                                <button
                                                    type="button"
                                                    aria-label="Next screenshot"
                                                    onClick={() =>
                                                        setActiveImageIndex(
                                                            (prev) =>
                                                                (prev + 1) %
                                                                galleryImages.length
                                                        )
                                                    }
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-indigo-400/30 bg-[#030712]/75 p-2 text-white backdrop-blur-md hover:border-sky-400"
                                                >
                                                    <ChevronRight className="h-4 w-4" />
                                                </button>
                                            </>
                                        )}
                                    </div>

                                    {/* Screenshots / Preview Thumbnails */}
                                    {galleryImages.length > 1 && (
                                        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                                            {galleryImages.map((img, idx) => (
                                                <button
                                                    key={`${img.url}-${idx}`}
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveImageIndex(idx)
                                                    }
                                                    className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-xl border transition-all ${
                                                        idx === activeImageIndex
                                                            ? "border-sky-400 ring-2 ring-sky-400/30"
                                                            : "border-indigo-500/20 opacity-70 hover:opacity-100"
                                                    }`}
                                                >
                                                    <Image
                                                        src={img.url}
                                                        alt={img.label}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Title, Rating & Description */}
                                <div>
                                    <div className="mb-2 flex flex-wrap items-center gap-3">
                                        <div className="flex items-center gap-1 text-sm text-amber-300">
                                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                            <span className="font-semibold text-white">
                                                4.9
                                            </span>
                                            <span className="text-slate-400">
                                                (127 reviews)
                                            </span>
                                        </div>
                                        <span className="text-slate-600">•</span>
                                        <span className="text-xs font-medium text-emerald-400">
                                            Verified Production Asset
                                        </span>
                                    </div>

                                    <h1 className="mb-3 text-3xl font-bold text-white md:text-4xl">
                                        {product.title}
                                    </h1>
                                    <p className="mb-4 text-lg text-slate-300">
                                        {product.shortDescription}
                                    </p>

                                    {/* Technology Stack Badges */}
                                    <div className="mb-6 flex flex-wrap gap-2">
                                        {product.tags.map((tag, idx) => (
                                            <span
                                                key={idx}
                                                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-sky-300"
                                            >
                                                <Code2 className="h-3 w-3" />
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/60 p-6 text-sm leading-relaxed text-slate-300">
                                        {product.longDescription}
                                    </div>
                                </div>
                            </div>

                            {/* Right 5 cols: Sticky Purchase & License Panel */}
                            <div className="lg:sticky lg:top-24 lg:col-span-5">
                                <div className="rounded-2xl border border-indigo-500/30 bg-[#0B1120]/85 p-6 shadow-2xl shadow-indigo-950/70 backdrop-blur-xl">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                                                Select License Tier
                                            </span>
                                            <div className="mt-1 flex items-baseline gap-2.5">
                                                <span className="text-3xl font-bold text-white">
                                                    {activeTier?.label ===
                                                    "ultimate"
                                                        ? "Custom"
                                                        : `₹${activeFinalPrice.toLocaleString()}`}
                                                </span>
                                                {activeTier?.label !==
                                                    "ultimate" &&
                                                    activeDiscount > 0 && (
                                                        <>
                                                            <span className="text-sm text-slate-400 line-through">
                                                                ₹
                                                                {activeTier.price.toLocaleString()}
                                                            </span>
                                                            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-400">
                                                                Save{" "}
                                                                {activeDiscount}
                                                                %
                                                            </span>
                                                        </>
                                                    )}
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={handleToggleWishlist}
                                            aria-label="Toggle wishlist"
                                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-indigo-400/30 bg-indigo-500/10 text-slate-200 transition-colors hover:border-sky-400"
                                        >
                                            <Heart
                                                className={`h-4 w-4 ${
                                                    wishlisted
                                                        ? "fill-rose-500 text-rose-500"
                                                        : ""
                                                }`}
                                            />
                                        </button>
                                    </div>

                                    {/* Plan selector pills */}
                                    <div className="mt-5 grid grid-cols-4 gap-1.5 rounded-xl border border-indigo-500/20 bg-[#030712]/70 p-1">
                                        {product.pricingOptions.map((tier) => (
                                            <button
                                                key={tier.label}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedPlan(tier.label)
                                                }
                                                className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold capitalize transition-all ${
                                                    selectedPlan === tier.label
                                                        ? "bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow"
                                                        : "text-slate-400 hover:text-white"
                                                }`}
                                            >
                                                {tier.label}
                                            </button>
                                        ))}
                                    </div>

                                    {/* License Info */}
                                    <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-3.5 text-xs text-slate-300">
                                        <div className="mb-1 flex items-center gap-1.5 font-semibold text-sky-300">
                                            <ShieldCheck className="h-4 w-4" />
                                            License Information
                                        </div>
                                        <p>{getLicenseSummary(selectedPlan)}</p>
                                    </div>

                                    {/* Primary Actions */}
                                    <div className="mt-5 space-y-2.5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (
                                                    activeTier.label ===
                                                    "ultimate"
                                                ) {
                                                    window.open(
                                                        "https://digicraft.one",
                                                        "_blank"
                                                    );
                                                } else {
                                                    handlePurchase(
                                                        product._id,
                                                        product.title,
                                                        activeTier
                                                    );
                                                }
                                            }}
                                            className="w-full cursor-pointer rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40"
                                        >
                                            {activeTier.label === "ultimate"
                                                ? "Contact DigiCraft"
                                                : `Get ${activeTier.label} Plan`}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleAddToCart}
                                            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/10 py-3 text-sm font-semibold text-sky-200 transition-colors hover:border-sky-400/60 hover:bg-indigo-500/20"
                                        >
                                            <ShoppingBag className="h-4 w-4" />
                                            Add to Cart
                                        </button>

                                        {/* Live Product Demo / Catalog Buttons */}
                                        {(product.demoLink ||
                                            product.catelogLink) && (
                                            <div className="flex gap-2 pt-1">
                                                {product.demoLink && (
                                                    <Link
                                                        href={product.demoLink}
                                                        target="_blank"
                                                        className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                                                    >
                                                        <Play className="h-3.5 w-3.5" />
                                                        Live Product Demo
                                                    </Link>
                                                )}
                                                {product.catelogLink && (
                                                    <Link
                                                        href={
                                                            product.catelogLink
                                                        }
                                                        target="_blank"
                                                        className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-indigo-500/20"
                                                    >
                                                        <BookOpen className="h-3.5 w-3.5" />
                                                        View Catalog
                                                    </Link>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    {/* Seller / Developer Information */}
                                    <div className="mt-6 flex items-center justify-between border-t border-indigo-500/15 pt-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-sky-500 font-bold text-white">
                                                DC
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-1 text-sm font-semibold text-white">
                                                    <span>DigiCraft Team</span>
                                                    <BadgeCheck className="h-4 w-4 text-sky-400" />
                                                </div>
                                                <p className="text-xs text-slate-400">
                                                    Verified Developer • &lt;2h
                                                    response
                                                </p>
                                            </div>
                                        </div>
                                        <Link
                                            href="/contact"
                                            className="text-xs font-semibold text-sky-400 hover:underline"
                                        >
                                            Contact
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Plan Comparison */}
                <section id="pricing-section" className="px-4 py-14">
                    <div className="mx-auto max-w-7xl">
                        <h2 className="mb-8 text-center text-3xl font-bold text-white">
                            Choose Your Plan
                        </h2>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                            {product.pricingOptions.map((tier) => (
                                <PricingCard
                                    key={tier.label}
                                    tier={tier}
                                    isPopular={tier.label === "plus"}
                                    product={product._id}
                                    title={product.title}
                                    onSelect={handlePurchase}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* Features, Technical Specs & Deliverables */}
                <section className="px-4 py-12">
                    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-3">
                        <div className="space-y-8 lg:col-span-2">
                            <div>
                                <h2 className="mb-6 text-2xl font-bold text-white">
                                    Key Features
                                </h2>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    {product.features.map((feature, index) => (
                                        <div
                                            key={index}
                                            onClick={() =>
                                                setSelectedFeature(index)
                                            }
                                            className="group cursor-pointer overflow-hidden rounded-xl border border-indigo-500/20 bg-[#0B1120]/70 transition-all duration-300 hover:border-sky-400/45 hover:shadow-lg"
                                        >
                                            <div className="flex">
                                                <div className="relative h-24 w-32 shrink-0 overflow-hidden">
                                                    <Image
                                                        src={feature.imageUrl}
                                                        alt={feature.title}
                                                        fill
                                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                                    />
                                                </div>
                                                <div className="flex flex-1 flex-col justify-center p-4">
                                                    <h3 className="mb-1 text-base font-semibold text-white transition-colors group-hover:text-sky-300">
                                                        {feature.title}
                                                    </h3>
                                                    <p className="line-clamp-2 text-xs text-slate-400">
                                                        {feature.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Technical Specifications */}
                            <div className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/60 p-6">
                                <h3 className="mb-4 text-xl font-bold text-white">
                                    Technical Specifications
                                </h3>
                                <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                                    <div className="rounded-xl border border-indigo-500/15 bg-[#030712]/60 p-3.5">
                                        <p className="text-xs text-slate-400">
                                            Category
                                        </p>
                                        <p className="mt-1 font-semibold capitalize text-white">
                                            {product.categories?.[0]?.name ||
                                                product.category}
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-indigo-500/15 bg-[#030712]/60 p-3.5">
                                        <p className="text-xs text-slate-400">
                                            Tech Stack
                                        </p>
                                        <p className="mt-1 font-semibold text-white">
                                            {product.tags.join(", ") ||
                                                "Modern Web Stack"}
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-indigo-500/15 bg-[#030712]/60 p-3.5">
                                        <p className="text-xs text-slate-400">
                                            Deliverables Included
                                        </p>
                                        <p className="mt-1 font-semibold text-white">
                                            {product.deliverables.length}{" "}
                                            modules & assets
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-indigo-500/15 bg-[#030712]/60 p-3.5">
                                        <p className="text-xs text-slate-400">
                                            Code Quality
                                        </p>
                                        <p className="mt-1 font-semibold text-white">
                                            Responsive, SEO & Production Ready
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Deliverables */}
                        <div className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/60 p-6 h-fit">
                            <h3 className="mb-4 text-xl font-bold text-white">
                                What You&apos;ll Get
                            </h3>
                            <div className="space-y-3">
                                {product.deliverables.map(
                                    (deliverable, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3"
                                        >
                                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                                            <span className="text-sm text-slate-300">
                                                {deliverable}
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Customer Ratings & Reviews */}
                <section className="px-4 py-12">
                    <div className="mx-auto max-w-7xl">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-sky-400">
                                    Verified Feedback
                                </p>
                                <h2 className="text-2xl font-bold text-white md:text-3xl">
                                    Customer Ratings &amp; Reviews
                                </h2>
                            </div>
                            <div className="flex items-center gap-2 rounded-full border border-indigo-500/25 bg-[#0B1120]/80 px-4 py-2">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span className="text-sm font-bold text-white">
                                    4.9 / 5.0
                                </span>
                                <span className="text-xs text-slate-400">
                                    (127 verified reviews)
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                            {SAMPLE_REVIEWS.map((review) => (
                                <div
                                    key={review.name}
                                    className="rounded-2xl border border-indigo-500/20 bg-[#0B1120]/70 p-5"
                                >
                                    <div className="mb-3 flex items-center gap-1">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <Star
                                                key={s}
                                                className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                                            />
                                        ))}
                                    </div>
                                    <p className="text-sm leading-relaxed text-slate-300">
                                        &ldquo;{review.comment}&rdquo;
                                    </p>
                                    <div className="mt-4 border-t border-indigo-500/15 pt-3">
                                        <p className="text-sm font-semibold text-white">
                                            {review.name}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            {review.role}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ Accordion */}
                <section className="px-4 py-12">
                    <div className="mx-auto max-w-4xl">
                        <h2 className="mb-8 text-center text-2xl font-bold text-white md:text-3xl">
                            Frequently Asked Questions
                        </h2>
                        <div className="space-y-3">
                            {PRODUCT_FAQS.map((faq, idx) => {
                                const isOpen = openFaqIndex === idx;
                                return (
                                    <div
                                        key={faq.q}
                                        className="overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#0B1120]/70"
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenFaqIndex(
                                                    isOpen ? null : idx
                                                )
                                            }
                                            className="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left text-sm font-semibold text-white hover:text-sky-300"
                                        >
                                            <span>{faq.q}</span>
                                            <ChevronDown
                                                className={`h-4 w-4 shrink-0 text-sky-400 transition-transform duration-200 ${
                                                    isOpen ? "rotate-180" : ""
                                                }`}
                                            />
                                        </button>
                                        <AnimatePresence>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    animate={{
                                                        height: "auto",
                                                        opacity: 1,
                                                    }}
                                                    exit={{
                                                        height: 0,
                                                        opacity: 0,
                                                    }}
                                                    transition={{
                                                        duration: 0.2,
                                                    }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="border-t border-indigo-500/15 px-5 py-3.5 text-sm leading-relaxed text-slate-400">
                                                        {faq.a}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="px-4 py-12 pb-20">
                        <div className="mx-auto max-w-7xl">
                            <h2 className="mb-8 text-2xl font-bold text-white md:text-3xl">
                                Related Products
                            </h2>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                {relatedProducts.map((rel) => {
                                    const base =
                                        rel.pricingOptions.find(
                                            (o) => o.label === "base"
                                        )?.price ?? 0;
                                    return (
                                        <Link
                                            key={rel._id}
                                            href={`/products/${rel.seo?.slug || rel._id}`}
                                            className="group overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#0B1120]/70 transition-all hover:-translate-y-1 hover:border-sky-400/45"
                                        >
                                            <div className="relative aspect-[16/10] w-full overflow-hidden">
                                                <Image
                                                    src={rel.coverImage.url}
                                                    alt={rel.title}
                                                    fill
                                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                            </div>
                                            <div className="p-5">
                                                <h3 className="line-clamp-1 text-lg font-bold text-white group-hover:text-sky-300">
                                                    {rel.title}
                                                </h3>
                                                <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                                                    {rel.shortDescription}
                                                </p>
                                                <p className="mt-3 text-base font-bold text-sky-300">
                                                    ₹{base.toLocaleString()}
                                                </p>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                )}

                {/* Feature Modal */}
                {selectedFeature !== null && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/80 p-4 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.92 }}
                            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-indigo-500/30 bg-[#0B1120]"
                        >
                            <div className="flex items-center justify-between border-b border-indigo-500/20 p-6">
                                <h3 className="text-2xl font-bold text-white">
                                    {product.features[selectedFeature].title}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => setSelectedFeature(null)}
                                    className="rounded-lg p-2 hover:bg-indigo-500/15"
                                >
                                    <XMarkIcon className="h-6 w-6 text-slate-400 hover:text-white" />
                                </button>
                            </div>
                            <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-2">
                                <div className="relative h-80 w-full overflow-hidden rounded-xl">
                                    <Image
                                        src={
                                            product.features[selectedFeature]
                                                .imageUrl
                                        }
                                        alt={
                                            product.features[selectedFeature]
                                                .title
                                        }
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <p className="text-base leading-relaxed text-slate-300">
                                    {
                                        product.features[selectedFeature]
                                            .description
                                    }
                                </p>
                            </div>
                        </motion.div>
                    </div>
                )}

                <Footer />
            </div>

            {process.env.NODE_ENV === "development" && product && (
                <SEOValidator
                    product={product}
                    productUrl={`https://marketplace.digicraft.one/products/${product.seo?.slug || productParam}`}
                />
            )}
        </main>
    );
}
