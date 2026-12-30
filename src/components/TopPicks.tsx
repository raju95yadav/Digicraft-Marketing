"use client";

import { useMarketplaceStore } from "@/lib/marketplaceStore";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowRight,
    ExternalLink,
    Eye,
    Heart,
    ShoppingBag,
    Star,
    X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

type TabKey = "trending" | "new-arrivals" | "best-sellers";

const TABS: { key: TabKey; label: string }[] = [
    { key: "trending", label: "Trending" },
    { key: "new-arrivals", label: "New Arrivals" },
    { key: "best-sellers", label: "Best Sellers" },
];

interface ProductFeature {
    imageUrl: string;
    imagePublicId: string;
    title: string;
    description: string;
}

interface PricingTier {
    label: "base" | "plus" | "pro" | "ultimate";
    price: number;
    discountPercentage?: number;
}

interface Product {
    _id: string;
    title: string;
    shortDescription: string;
    longDescription: string;
    coverImage: { url: string; publicId: string };
    deliverables: string[];
    category: string;
    features: ProductFeature[];
    pricingOptions: PricingTier[];
    tags?: string[];
    seo?: { slug?: string };
    liveDemoUrl?: string;
    previewUrl?: string;
    rating?: number;
    reviewCount?: number;
    createdAt: string;
    updatedAt: string;
}

function getCategoryDisplayName(category: string) {
    const categoryMap: Record<string, string> = {
        ecommerce: "E-commerce",
        portfolio: "Portfolio",
        blog: "Blog",
        landing: "Business",
        custom: "Custom",
    };
    return categoryMap[category] || category;
}

function TopPickCard({
    product,
    index,
    onQuickView,
}: {
    product: Product;
    index: number;
    onQuickView: (product: Product) => void;
}) {
    const { addToCart, toggleWishlist, isInWishlist } = useMarketplaceStore();
    const wishlisted = isInWishlist(product._id);

    const basePricing = product.pricingOptions.find(
        (option) => option.label === "base"
    );
    const basePrice = basePricing?.price ?? 0;
    const discountPercentage = basePricing?.discountPercentage ?? 0;
    const finalPrice = Math.round(
        basePrice - (basePrice * discountPercentage) / 100
    );
    const isFree = finalPrice <= 0;

    const rating = product.rating ?? 4.9;
    const reviewCount = product.reviewCount ?? 42;
    const productHref = `/products/${product.seo?.slug || product._id}`;
    const previewHref = product.liveDemoUrl || product.previewUrl || productHref;
    const isExternalPreview = Boolean(
        product.liveDemoUrl || product.previewUrl
    );

    const handleAddToCart = () => {
        addToCart({
            id: product._id,
            title: product.title,
            price: finalPrice,
            image: product.coverImage?.url,
            category: product.category,
        });
        toast.success(`${product.title} added to cart`);
    };

    const handleToggleWishlist = () => {
        const added = toggleWishlist({
            id: product._id,
            title: product.title,
            price: finalPrice,
            image: product.coverImage?.url,
            category: product.category,
        });
        toast.success(
            added
                ? `${product.title} saved to wishlist`
                : `${product.title} removed from wishlist`
        );
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-[#0B1120]/85 to-slate-950/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/45 hover:shadow-2xl hover:shadow-indigo-950/70"
        >
            {/* Consistent 16:10 Thumbnail */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                <Image
                    src={product.coverImage.url}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-black/25" />

                {/* Free / Premium + Discount Badges */}
                <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5">
                    <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white shadow ${
                            isFree
                                ? "bg-emerald-500/90"
                                : "bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500"
                        }`}
                    >
                        {isFree ? "Free" : "Premium"}
                    </span>
                    {discountPercentage > 0 && (
                        <span className="rounded-full bg-rose-500/90 px-2 py-0.5 text-[11px] font-bold text-white">
                            -{discountPercentage}%
                        </span>
                    )}
                </div>

                {/* Wishlist + Quick View floating actions */}
                <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`Quick view ${product.title}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-indigo-400/30 bg-[#030712]/75 text-slate-200 backdrop-blur-md transition-all hover:scale-110 hover:border-sky-400/60 hover:text-sky-300"
                    >
                        <Eye className="h-3.5 w-3.5" />
                    </button>
                    <button
                        type="button"
                        onClick={handleToggleWishlist}
                        aria-label={
                            wishlisted
                                ? "Remove from wishlist"
                                : "Add to wishlist"
                        }
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-indigo-400/30 bg-[#030712]/75 text-slate-200 backdrop-blur-md transition-all hover:scale-110 hover:border-sky-400/60"
                    >
                        <Heart
                            className={`h-3.5 w-3.5 transition-colors ${
                                wishlisted
                                    ? "fill-rose-500 text-rose-500"
                                    : "text-slate-200"
                            }`}
                        />
                    </button>
                </div>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                    <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                            {getCategoryDisplayName(product.category)}
                        </span>
                        <div className="flex items-center gap-1 text-xs text-amber-300">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            <span className="font-semibold text-slate-200">
                                {rating.toFixed(1)}
                            </span>
                            <span className="text-slate-400">
                                ({reviewCount})
                            </span>
                        </div>
                    </div>

                    <Link href={productHref} className="mt-1.5 block">
                        <h3 className="line-clamp-1 text-lg font-bold text-slate-50 transition-colors group-hover:text-sky-300">
                            {product.title}
                        </h3>
                    </Link>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {product.shortDescription}
                    </p>

                    {/* Price & Discount */}
                    <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-white">
                            {isFree
                                ? "Free"
                                : `₹${finalPrice.toLocaleString()}`}
                        </span>
                        {!isFree && discountPercentage > 0 && (
                            <span className="text-xs text-slate-400 line-through">
                                ₹{basePrice.toLocaleString()}
                            </span>
                        )}
                    </div>
                </div>

                {/* Actions: Add to Cart + Preview */}
                <div className="mt-5 flex items-center gap-2">
                    <button
                        type="button"
                        onClick={handleAddToCart}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:shadow-lg hover:shadow-indigo-500/30"
                    >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add to Cart
                    </button>
                    <Link
                        href={previewHref}
                        target={isExternalPreview ? "_blank" : undefined}
                        rel={
                            isExternalPreview ? "noopener noreferrer" : undefined
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-full border border-indigo-400/35 bg-indigo-500/10 px-3.5 py-2.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-indigo-500/20"
                    >
                        Preview
                        <ExternalLink className="h-3 w-3" />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}

function QuickViewModal({
    product,
    onClose,
}: {
    product: Product | null;
    onClose: () => void;
}) {
    const { addToCart, toggleWishlist, isInWishlist } = useMarketplaceStore();

    useEffect(() => {
        if (!product) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [product, onClose]);

    if (!product) return null;

    const basePricing = product.pricingOptions.find(
        (option) => option.label === "base"
    );
    const basePrice = basePricing?.price ?? 0;
    const discountPercentage = basePricing?.discountPercentage ?? 0;
    const finalPrice = Math.round(
        basePrice - (basePrice * discountPercentage) / 100
    );
    const wishlisted = isInWishlist(product._id);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030712]/80 p-4 backdrop-blur-md"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: 12 }}
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-modal="true"
                    className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-indigo-500/30 bg-[#0B1120]/95 shadow-2xl shadow-indigo-950/80 backdrop-blur-xl"
                >
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close quick view"
                        className="absolute right-4 top-4 z-20 rounded-full border border-indigo-400/30 bg-[#030712]/80 p-1.5 text-slate-300 hover:text-white"
                    >
                        <X className="h-4 w-4" />
                    </button>

                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[300px] bg-slate-900">
                            <Image
                                src={product.coverImage.url}
                                alt={product.title}
                                fill
                                className="object-cover"
                            />
                        </div>

                        <div className="flex flex-col justify-between p-6">
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                                    {getCategoryDisplayName(product.category)}
                                </span>
                                <h3 className="mt-1 text-xl font-bold text-white">
                                    {product.title}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                                    {product.shortDescription}
                                </p>

                                <div className="mt-4 flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-white">
                                        {finalPrice <= 0
                                            ? "Free"
                                            : `₹${finalPrice.toLocaleString()}`}
                                    </span>
                                    {finalPrice > 0 &&
                                        discountPercentage > 0 && (
                                            <span className="text-sm text-slate-400 line-through">
                                                ₹{basePrice.toLocaleString()}
                                            </span>
                                        )}
                                </div>

                                <div className="mt-4 space-y-1.5">
                                    {product.deliverables
                                        .slice(0, 4)
                                        .map((d, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-2 text-xs text-slate-300"
                                            >
                                                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                                                <span>{d}</span>
                                            </div>
                                        ))}
                                </div>
                            </div>

                            <div className="mt-6 flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        addToCart({
                                            id: product._id,
                                            title: product.title,
                                            price: finalPrice,
                                            image: product.coverImage?.url,
                                            category: product.category,
                                        });
                                        toast.success(
                                            `${product.title} added to cart`
                                        );
                                    }}
                                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-4 py-2.5 text-xs font-semibold text-white"
                                >
                                    <ShoppingBag className="h-3.5 w-3.5" />
                                    Add to Cart
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const added = toggleWishlist({
                                            id: product._id,
                                            title: product.title,
                                            price: finalPrice,
                                            image: product.coverImage?.url,
                                            category: product.category,
                                        });
                                        toast.success(
                                            added
                                                ? "Saved to wishlist"
                                                : "Removed from wishlist"
                                        );
                                    }}
                                    aria-label="Toggle wishlist"
                                    className="rounded-full border border-indigo-400/35 p-2.5 text-slate-200 hover:border-sky-400"
                                >
                                    <Heart
                                        className={`h-4 w-4 ${
                                            wishlisted
                                                ? "fill-rose-500 text-rose-500"
                                                : ""
                                        }`}
                                    />
                                </button>
                                <Link
                                    href={`/products/${product.seo?.slug || product._id}`}
                                    className="rounded-full border border-indigo-400/35 px-3.5 py-2.5 text-xs font-semibold text-sky-300 hover:bg-indigo-500/15"
                                >
                                    Full Page
                                </Link>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

const TopPicks = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<TabKey>("trending");
    const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
        null
    );

    useEffect(() => {
        const fetchTopPicks = async () => {
            try {
                setLoading(true);
                const res = await fetch("/api/products");
                const data = await res.json();
                if (data?.success && Array.isArray(data.data)) {
                    setProducts(data.data);
                } else {
                    setError("Failed to fetch top picks");
                }
            } catch (err) {
                setError("Failed to fetch top picks");
                console.error("Error fetching top picks:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchTopPicks();
    }, []);

    const displayedProducts = useMemo(() => {
        if (products.length === 0) return [];
        const list = [...products];
        if (activeTab === "new-arrivals") {
            return list
                .sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                )
                .slice(0, 6);
        }
        if (activeTab === "best-sellers") {
            return list
                .sort((a, b) => {
                    const aDisc =
                        a.pricingOptions.find((o) => o.label === "base")
                            ?.discountPercentage ?? 0;
                    const bDisc =
                        b.pricingOptions.find((o) => o.label === "base")
                            ?.discountPercentage ?? 0;
                    return bDisc - aDisc;
                })
                .slice(0, 6);
        }
        return list.slice(0, 6);
    }, [products, activeTab]);

    return (
        <section className="relative overflow-hidden bg-[#030712] px-4 py-20">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] to-[#070b1e]/60" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_100%)]" />

            <div className="relative mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="mb-10 text-center"
                >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                        Featured Collection
                    </p>
                    <h2 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                        Top Picks
                    </h2>
                    <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-400 md:text-base">
                        Our most popular and highly-rated pre-built software
                        solutions, ready to launch.
                    </p>

                    {/* Tabs: Trending | New Arrivals | Best Sellers */}
                    <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-indigo-500/25 bg-[#0B1120]/80 p-1.5 backdrop-blur-md">
                        {TABS.map((tab) => {
                            const active = activeTab === tab.key;
                            return (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                                        active
                                            ? "text-white"
                                            : "text-slate-400 hover:text-slate-200"
                                    }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="top-picks-tab"
                                            transition={{
                                                type: "spring",
                                                stiffness: 350,
                                                damping: 30,
                                            }}
                                            className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500"
                                        />
                                    )}
                                    <span className="relative z-10">
                                        {tab.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </motion.div>

                {loading ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="h-[380px] animate-pulse rounded-2xl border border-indigo-500/15 bg-[#0B1120]/50"
                            />
                        ))}
                    </div>
                ) : error || displayedProducts.length === 0 ? (
                    <div className="py-12 text-center">
                        <p className="mb-6 text-slate-400">
                            {error ||
                                "No featured products available right now."}
                        </p>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-8 py-3.5 font-semibold text-white"
                        >
                            Browse Marketplace
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <AnimatePresence mode="popLayout">
                            {displayedProducts.map((product, index) => (
                                <TopPickCard
                                    key={product._id}
                                    product={product}
                                    index={index}
                                    onQuickView={setQuickViewProduct}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                <div className="mt-12 text-center">
                    <Link
                        href="/products"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-8 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25"
                    >
                        View All Products
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>

            <QuickViewModal
                product={quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
        </section>
    );
};

export default TopPicks;
