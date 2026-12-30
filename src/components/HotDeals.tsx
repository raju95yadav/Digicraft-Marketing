"use client";

import { useMarketplaceStore } from "@/lib/marketplaceStore";
import { motion } from "framer-motion";
import {
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Clock,
    Heart,
    ShoppingBag,
    Tag,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

interface PricingTier {
    label: "base" | "plus" | "pro" | "ultimate";
    price: number;
    discountPercentage?: number;
}

interface Product {
    _id: string;
    title: string;
    shortDescription: string;
    coverImage: { url: string; publicId: string };
    deliverables: string[];
    category: string;
    pricingOptions: PricingTier[];
    seo?: { slug?: string };
    stock?: number;
    totalStock?: number;
    offerExpiresAt?: string;
}

interface OfferAPIItem {
    _id: string;
    expiresAt: string;
    products: Array<{
        productId?: { _id?: string } | string;
        offerDiscountPercentage?: number;
    }>;
}

function CountdownBadge({ expiresAt }: { expiresAt: string }) {
    const [timeLeft, setTimeLeft] = useState<string>("");

    useEffect(() => {
        const update = () => {
            const diff = new Date(expiresAt).getTime() - Date.now();
            if (diff <= 0) {
                setTimeLeft("Expired");
                return;
            }
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);
            const secs = Math.floor((diff / 1000) % 60);
            setTimeLeft(
                days > 0
                    ? `${days}d ${hours}h ${mins}m ${secs}s`
                    : `${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`
            );
        };

        update();
        const timer = setInterval(update, 1000);
        return () => clearInterval(timer);
    }, [expiresAt]);

    if (!timeLeft) return null;

    return (
        <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-[#030712]/80 px-2.5 py-1 text-[11px] font-mono font-medium text-sky-300 backdrop-blur-md">
            <Clock className="h-3 w-3 text-sky-400" />
            <span>{timeLeft}</span>
        </div>
    );
}

function HotDealCard({
    product,
    index,
}: {
    product: Product;
    index: number;
}) {
    const { addToCart, toggleWishlist, isInWishlist } = useMarketplaceStore();
    const wishlisted = isInWishlist(product._id);

    const basePricing = product.pricingOptions.find(
        (option) => option.label === "base"
    );
    const basePrice = basePricing?.price || 0;
    const discountPercentage = basePricing?.discountPercentage || 0;
    const discountedPrice = Math.round(
        basePrice - (basePrice * discountPercentage) / 100
    );

    const getCategoryDisplayName = (category: string) => {
        const categoryMap: Record<string, string> = {
            ecommerce: "E-commerce",
            portfolio: "Portfolio",
            blog: "Blog",
            landing: "Business",
            custom: "Custom",
        };
        return categoryMap[category] || category;
    };

    const hasRealStock =
        typeof product.stock === "number" &&
        typeof product.totalStock === "number" &&
        product.totalStock > 0;
    const stockPercent = hasRealStock
        ? Math.min(
              100,
              Math.max(0, Math.round((product.stock! / product.totalStock!) * 100))
          )
        : 0;

    const handleAddToCart = () => {
        addToCart({
            id: product._id,
            title: product.title,
            price: discountedPrice,
            image: product.coverImage?.url,
            category: product.category,
        });
        toast.success(`${product.title} added to cart`);
    };

    const handleToggleWishlist = () => {
        const added = toggleWishlist({
            id: product._id,
            title: product.title,
            price: discountedPrice,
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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className="group relative flex w-[320px] sm:w-[360px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-[#0B1120]/85 to-slate-950/60 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/45 hover:shadow-2xl hover:shadow-indigo-950/70"
        >
            {/* Top Image with Zoom on Hover */}
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={product.coverImage.url}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-black/30" />

                {/* Wishlist Button */}
                <button
                    type="button"
                    onClick={handleToggleWishlist}
                    aria-label={
                        wishlisted ? "Remove from wishlist" : "Add to wishlist"
                    }
                    className="absolute left-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-indigo-400/30 bg-[#030712]/75 text-slate-200 backdrop-blur-md transition-all hover:scale-110 hover:border-sky-400/60"
                >
                    <Heart
                        className={`h-4 w-4 transition-colors ${
                            wishlisted
                                ? "fill-rose-500 text-rose-500"
                                : "text-slate-200"
                        }`}
                    />
                </button>

                {/* Discount Percentage Badge */}
                {discountPercentage > 0 && (
                    <div className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
                        <Tag className="h-3 w-3" />
                        {discountPercentage}% OFF
                    </div>
                )}

                {/* Countdown timer only when real offer expiry exists */}
                {product.offerExpiresAt && (
                    <div className="absolute bottom-3 left-3 z-10">
                        <CountdownBadge expiresAt={product.offerExpiresAt} />
                    </div>
                )}
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                        {getCategoryDisplayName(product.category)}
                    </span>
                    <Link
                        href={`/products/${product.seo?.slug || product._id}`}
                        className="mt-1 block"
                    >
                        <h3 className="line-clamp-1 text-xl font-bold text-slate-50 transition-colors group-hover:text-sky-300">
                            {product.title}
                        </h3>
                    </Link>

                    {/* Pricing */}
                    <div className="mt-3 flex items-baseline gap-2.5">
                        <span className="text-2xl font-bold text-white">
                            ₹{discountedPrice.toLocaleString()}
                        </span>
                        {discountPercentage > 0 && (
                            <span className="text-sm text-slate-400 line-through">
                                ₹{Math.round(basePrice).toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Limited Stock Progress Indicator — ONLY when real stock data exists */}
                    {hasRealStock && (
                        <div className="mt-4">
                            <div className="mb-1 flex items-center justify-between text-[11px]">
                                <span className="text-amber-300 font-medium">
                                    Limited Stock
                                </span>
                                <span className="text-slate-400">
                                    {product.stock} of {product.totalStock} left
                                </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500 transition-all duration-500"
                                    style={{ width: `${stockPercent}%` }}
                                />
                            </div>
                        </div>
                    )}

                    <div className="mt-4 space-y-1.5">
                        {product.deliverables
                            .slice(0, 3)
                            .map((deliverable, i) => (
                                <div
                                    key={i}
                                    className="flex items-center gap-2"
                                >
                                    <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-sky-400" />
                                    <span className="line-clamp-1 text-xs text-slate-400">
                                        {deliverable}
                                    </span>
                                </div>
                            ))}
                    </div>
                </div>

                {/* Actions: Add to Cart + View Deal */}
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
                        href={`/products/${product.seo?.slug || product._id}`}
                        className="inline-flex items-center justify-center rounded-full border border-indigo-400/35 bg-indigo-500/10 px-4 py-2.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-indigo-500/20"
                    >
                        Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}

const HotDeals = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const carouselRef = useRef<HTMLDivElement>(null);
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const scrollLeftRef = useRef(0);

    useEffect(() => {
        const fetchHotDeals = async () => {
            try {
                setLoading(true);
                const [productsRes, offersRes] = await Promise.allSettled([
                    fetch("/api/products").then((r) => r.json()),
                    fetch("/api/offers").then((r) =>
                        r.ok ? r.json() : null
                    ),
                ]);

                const expiryMap = new Map<string, string>();
                if (
                    offersRes.status === "fulfilled" &&
                    offersRes.value?.success &&
                    Array.isArray(offersRes.value.data)
                ) {
                    (offersRes.value.data as OfferAPIItem[]).forEach((offer) => {
                        if (!offer.expiresAt) return;
                        offer.products?.forEach((entry) => {
                            const id =
                                typeof entry.productId === "string"
                                    ? entry.productId
                                    : entry.productId?._id;
                            if (id && !expiryMap.has(String(id))) {
                                expiryMap.set(String(id), offer.expiresAt);
                            }
                        });
                    });
                }

                if (
                    productsRes.status === "fulfilled" &&
                    productsRes.value?.success
                ) {
                    const productsWithDiscounts = (
                        productsRes.value.data as Product[]
                    )
                        .filter((product) => {
                            const basePricing = product.pricingOptions.find(
                                (option) => option.label === "base"
                            );
                            return (
                                basePricing &&
                                basePricing.discountPercentage &&
                                basePricing.discountPercentage > 0
                            );
                        })
                        .map((product) => ({
                            ...product,
                            offerExpiresAt: expiryMap.get(product._id),
                        }))
                        .sort((a, b) => {
                            const aDiscount =
                                a.pricingOptions.find(
                                    (option) => option.label === "base"
                                )?.discountPercentage || 0;
                            const bDiscount =
                                b.pricingOptions.find(
                                    (option) => option.label === "base"
                                )?.discountPercentage || 0;
                            return bDiscount - aDiscount;
                        });

                    setProducts(productsWithDiscounts);
                } else {
                    setError("Failed to fetch products");
                }
            } catch (err) {
                setError("Failed to fetch hot deals");
                console.error("Error fetching hot deals:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchHotDeals();
    }, []);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!carouselRef.current) return;
        isDraggingRef.current = true;
        startXRef.current = e.pageX - carouselRef.current.offsetLeft;
        scrollLeftRef.current = carouselRef.current.scrollLeft;
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isDraggingRef.current || !carouselRef.current) return;
        e.preventDefault();
        const x = e.pageX - carouselRef.current.offsetLeft;
        const walk = (x - startXRef.current) * 1.4;
        carouselRef.current.scrollLeft = scrollLeftRef.current - walk;
    };

    const stopDragging = () => {
        isDraggingRef.current = false;
    };

    const scrollByCard = (direction: "left" | "right") => {
        if (!carouselRef.current) return;
        carouselRef.current.scrollBy({
            left: direction === "left" ? -380 : 380,
            behavior: "smooth",
        });
    };

    if (loading) {
        return (
            <section className="relative overflow-hidden bg-[#030712] px-4 pt-12 pb-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-12 text-center">
                        <h2 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                            Hot Deals
                        </h2>
                        <p className="mt-2 text-slate-400">
                            Loading limited-time offers...
                        </p>
                    </div>
                    <div className="flex gap-5 overflow-hidden">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className="h-[400px] w-[340px] shrink-0 animate-pulse rounded-2xl border border-indigo-500/15 bg-[#0B1120]/50"
                            />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (error || products.length === 0) {
        return (
            <section className="relative overflow-hidden bg-[#030712] px-4 pt-12 pb-20">
                <div className="mx-auto max-w-7xl text-center">
                    <h2 className="mb-4 bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                        Hot Deals
                    </h2>
                    <p className="mx-auto mb-8 max-w-2xl text-slate-400">
                        {error
                            ? "Unable to load deals right now. Browse all offers in the marketplace."
                            : "No hot deals available at the moment. Check back soon!"}
                    </p>
                    <Link
                        href="/offers"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-8 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25"
                    >
                        View All Deals
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section className="relative overflow-hidden bg-[#030712] px-4 pt-12 pb-20">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] to-[#070b1e]/60" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_100%)]" />

            <div className="relative mx-auto max-w-7xl">
                <div className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
                    <div className="text-center sm:text-left">
                        <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-sky-400">
                            Limited-Time Offers
                        </p>
                        <h2 className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
                            Hot Deals
                        </h2>
                        <p className="mt-2 max-w-xl text-sm text-slate-400 md:text-base">
                            Drag or swipe through our highest-discount pre-built
                            software deals.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollByCard("left")}
                            aria-label="Scroll deals left"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/80 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollByCard("right")}
                            aria-label="Scroll deals right"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/80 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Horizontal drag / swipe carousel */}
                <div
                    ref={carouselRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={stopDragging}
                    onMouseLeave={stopDragging}
                    className="flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto pb-4 active:cursor-grabbing [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {products.map((product, index) => (
                        <HotDealCard
                            key={product._id}
                            product={product}
                            index={index}
                        />
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link
                        href="/offers"
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-8 py-4 font-semibold text-white transition-all hover:shadow-lg hover:shadow-indigo-500/25"
                    >
                        View All Deals
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default HotDeals;
