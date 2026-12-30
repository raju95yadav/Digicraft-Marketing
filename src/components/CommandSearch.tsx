"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowRight,
    Clock,
    Flame,
    Search,
    Sparkles,
    Tag,
    X,
} from "lucide-react";
import { useRouter } from "next/navigation";

export interface SearchableProduct {
    _id: string;
    title: string;
    category: string;
    tags: string[];
    shortDescription?: string;
    thumbnail?: string;
    price?: number;
    slug?: string;
    isFallback?: boolean;
}

const RECENT_SEARCHES_KEY = "digicraft_recent_searches";
export const OPEN_COMMAND_SEARCH_EVENT = "digicraft:open-command-search";

const POPULAR_SEARCHES = [
    "E-Commerce",
    "Next.js",
    "SaaS",
    "Portfolio",
    "React",
    "Tailwind",
    "Blog CMS",
];

const FALLBACK_PRODUCTS: SearchableProduct[] = [
    {
        _id: "fallback-ecom",
        title: "Modern E-Commerce Hub",
        category: "E-Commerce",
        tags: ["Next.js", "Stripe", "Tailwind", "MongoDB"],
        shortDescription: "Full-stack storefront with cart, checkout & admin.",
        price: 2499,
        isFallback: true,
    },
    {
        _id: "fallback-portfolio",
        title: "Creative Portfolio Pro",
        category: "Portfolio",
        tags: ["React", "Framer Motion", "TypeScript"],
        shortDescription: "Animated agency & developer showcase template.",
        price: 1299,
        isFallback: true,
    },
    {
        _id: "fallback-saas",
        title: "SaaS Business Launchpad",
        category: "Landing",
        tags: ["Next.js", "Tailwind", "Auth", "Analytics"],
        shortDescription: "High-converting startup landing page & dashboard.",
        price: 1499,
        isFallback: true,
    },
    {
        _id: "fallback-blog",
        title: "Content & Blog CMS",
        category: "Blog",
        tags: ["Next.js", "MDX", "SEO", "Prisma"],
        shortDescription: "SEO-optimized editorial & publishing platform.",
        price: 999,
        isFallback: true,
    },
];

export function openCommandSearch() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(OPEN_COMMAND_SEARCH_EVENT));
    }
}

export function CommandSearch() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const [recentSearches, setRecentSearches] = useState<string[]>([]);
    const [products, setProducts] =
        useState<SearchableProduct[]>(FALLBACK_PRODUCTS);

    const inputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();

    // Load recent searches from localStorage
    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) setRecentSearches(parsed.slice(0, 5));
            }
        } catch {
            // Ignore storage errors
        }
    }, []);

    // Fetch products for instant search
    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const res = await fetch("/api/products");
                if (!res.ok) return;
                const data = await res.json();
                if (
                    !cancelled &&
                    data?.success &&
                    Array.isArray(data.data) &&
                    data.data.length > 0
                ) {
                    setProducts(
                        data.data.map(
                            (p: {
                                _id: string;
                                title: string;
                                category?: string;
                                tags?: string[];
                                shortDescription?: string;
                                coverImage?: { url?: string };
                                pricingOptions?: Array<{
                                    label: string;
                                    price: number;
                                }>;
                                seo?: { slug?: string };
                            }) => ({
                                _id: p._id,
                                title: p.title,
                                category: p.category || "Software",
                                tags: Array.isArray(p.tags) ? p.tags : [],
                                shortDescription: p.shortDescription,
                                thumbnail: p.coverImage?.url,
                                price:
                                    p.pricingOptions?.find(
                                        (o) => o.label === "base"
                                    )?.price ?? p.pricingOptions?.[0]?.price,
                                slug: p.seo?.slug,
                            })
                        )
                    );
                }
            } catch {
                // Keep fallback products silently
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    // Global Ctrl+K / Cmd+K and custom open event
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setOpen((prev) => !prev);
            } else if (e.key === "Escape") {
                setOpen(false);
            }
        };

        const handleCustomOpen = () => setOpen(true);

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener(OPEN_COMMAND_SEARCH_EVENT, handleCustomOpen);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener(
                OPEN_COMMAND_SEARCH_EVENT,
                handleCustomOpen
            );
        };
    }, []);

    // Focus input & lock body scroll when open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
            setTimeout(() => inputRef.current?.focus(), 40);
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    const saveRecentSearch = useCallback((term: string) => {
        const trimmed = term.trim();
        if (!trimmed) return;
        setRecentSearches((prev) => {
            const next = [
                trimmed,
                ...prev.filter(
                    (t) => t.toLowerCase() !== trimmed.toLowerCase()
                ),
            ].slice(0, 5);
            try {
                window.localStorage.setItem(
                    RECENT_SEARCHES_KEY,
                    JSON.stringify(next)
                );
            } catch {
                // Ignore storage errors
            }
            return next;
        });
    }, []);

    const clearRecentSearches = () => {
        setRecentSearches([]);
        try {
            window.localStorage.removeItem(RECENT_SEARCHES_KEY);
        } catch {
            // Ignore
        }
    };

    const filteredResults = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return products.slice(0, 4);
        return products.filter((item) => {
            const inTitle = item.title.toLowerCase().includes(q);
            const inCategory = item.category.toLowerCase().includes(q);
            const inTags = item.tags.some((tag) =>
                tag.toLowerCase().includes(q)
            );
            const inDesc =
                item.shortDescription?.toLowerCase().includes(q) ?? false;
            return inTitle || inCategory || inTags || inDesc;
        });
    }, [query, products]);

    useEffect(() => {
        setActiveIndex(0);
    }, [query, filteredResults.length]);

    const handleSelectProduct = (item: SearchableProduct) => {
        saveRecentSearch(query.trim() || item.title);
        setOpen(false);
        if (item.isFallback) {
            router.push(`/products?q=${encodeURIComponent(item.title)}`);
        } else {
            router.push(`/products/${item.slug || item._id}`);
        }
    };

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (filteredResults.length === 0) return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((prev) => (prev + 1) % filteredResults.length);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex(
                (prev) =>
                    (prev - 1 + filteredResults.length) % filteredResults.length
            );
        } else if (e.key === "Enter") {
            e.preventDefault();
            const selected = filteredResults[activeIndex];
            if (selected) {
                handleSelectProduct(selected);
            } else if (query.trim()) {
                saveRecentSearch(query.trim());
                setOpen(false);
                router.push(
                    `/products?q=${encodeURIComponent(query.trim())}`
                );
            }
        }
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-start justify-center bg-[#030712]/80 px-4 pt-16 sm:pt-24 backdrop-blur-md"
                    onClick={() => setOpen(false)}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96, y: -12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: -12 }}
                        transition={{
                            type: "spring",
                            stiffness: 340,
                            damping: 28,
                        }}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Command Search"
                        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-indigo-500/30 bg-[#0B1120]/95 shadow-2xl shadow-indigo-950/80 backdrop-blur-xl"
                    >
                        {/* Large Search Bar */}
                        <div className="flex items-center gap-3 border-b border-indigo-500/20 px-5 py-4">
                            <Search className="h-5 w-5 shrink-0 text-sky-400" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleInputKeyDown}
                                placeholder="Search by product name, category, or technology (e.g. Next.js, Stripe)..."
                                className="w-full bg-transparent text-base text-slate-100 placeholder-slate-400 focus:outline-none"
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => setQuery("")}
                                    aria-label="Clear search"
                                    className="rounded-lg p-1 text-slate-400 hover:bg-indigo-500/20 hover:text-white"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                            <kbd className="hidden sm:inline-flex items-center rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                                ESC
                            </kbd>
                        </div>

                        {/* Body */}
                        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
                            {/* Recent Searches (when query is empty) */}
                            {!query && recentSearches.length > 0 && (
                                <div>
                                    <div className="mb-2 flex items-center justify-between px-1">
                                        <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            <Clock className="h-3.5 w-3.5 text-sky-400" />
                                            Recent Searches
                                        </span>
                                        <button
                                            type="button"
                                            onClick={clearRecentSearches}
                                            className="text-[11px] text-slate-400 hover:text-sky-300"
                                        >
                                            Clear
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {recentSearches.map((term) => (
                                            <button
                                                key={term}
                                                type="button"
                                                onClick={() => setQuery(term)}
                                                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                                            >
                                                <Clock className="h-3 w-3 text-slate-400" />
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Popular Searches */}
                            {!query && (
                                <div>
                                    <div className="mb-2 flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        <Flame className="h-3.5 w-3.5 text-violet-400" />
                                        Popular Searches
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {POPULAR_SEARCHES.map((term) => (
                                            <button
                                                key={term}
                                                type="button"
                                                onClick={() => setQuery(term)}
                                                className="inline-flex items-center gap-1 rounded-full border border-indigo-500/20 bg-[#060b18] px-3 py-1 text-xs text-sky-300 transition-colors hover:border-sky-400/50 hover:bg-indigo-500/15"
                                            >
                                                <Sparkles className="h-3 w-3" />
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Instant Search Results with Product Thumbnails */}
                            {filteredResults.length > 0 ? (
                                <div>
                                    <div className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                                        {query
                                            ? `Results (${filteredResults.length})`
                                            : "Instant Suggestions"}
                                    </div>
                                    <div className="space-y-1.5">
                                        {filteredResults.map((item, idx) => {
                                            const isSelected =
                                                idx === activeIndex;
                                            return (
                                                <button
                                                    key={item._id}
                                                    type="button"
                                                    onMouseEnter={() =>
                                                        setActiveIndex(idx)
                                                    }
                                                    onClick={() =>
                                                        handleSelectProduct(
                                                            item
                                                        )
                                                    }
                                                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-2.5 text-left transition-all ${
                                                        isSelected
                                                            ? "border-sky-400/45 bg-indigo-500/15"
                                                            : "border-transparent hover:border-indigo-500/25 hover:bg-indigo-500/10"
                                                    }`}
                                                >
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        {/* Product Thumbnail */}
                                                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-indigo-500/25 bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-sky-500/25 flex items-center justify-center">
                                                            {item.thumbnail ? (
                                                                <img
                                                                    src={
                                                                        item.thumbnail
                                                                    }
                                                                    alt={
                                                                        item.title
                                                                    }
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <Tag className="h-5 w-5 text-sky-300" />
                                                            )}
                                                        </div>

                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-2">
                                                                <span className="truncate text-sm font-semibold text-slate-100">
                                                                    {item.title}
                                                                </span>
                                                                <span className="shrink-0 rounded-full bg-indigo-500/20 px-2 py-0.5 text-[10px] font-medium text-sky-300">
                                                                    {
                                                                        item.category
                                                                    }
                                                                </span>
                                                            </div>
                                                            {item.tags.length >
                                                                0 && (
                                                                <div className="mt-1 flex flex-wrap gap-1">
                                                                    {item.tags
                                                                        .slice(
                                                                            0,
                                                                            4
                                                                        )
                                                                        .map(
                                                                            (
                                                                                t
                                                                            ) => (
                                                                                <span
                                                                                    key={
                                                                                        t
                                                                                    }
                                                                                    className="rounded bg-[#060b18] px-1.5 py-0.5 text-[10px] text-slate-400"
                                                                                >
                                                                                    {
                                                                                        t
                                                                                    }
                                                                                </span>
                                                                            )
                                                                        )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="flex shrink-0 items-center gap-2">
                                                        {item.price !==
                                                            undefined && (
                                                            <span className="text-xs font-bold text-sky-300">
                                                                ₹
                                                                {item.price.toLocaleString()}
                                                            </span>
                                                        )}
                                                        <ArrowRight className="h-4 w-4 text-slate-400" />
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                /* No-Results Illustration with Suggestions */
                                <div className="flex flex-col items-center justify-center py-8 text-center">
                                    <svg
                                        className="mb-3 h-20 w-20 text-indigo-400/80"
                                        viewBox="0 0 96 96"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                    >
                                        <circle
                                            cx="42"
                                            cy="42"
                                            r="24"
                                            stroke="currentColor"
                                            strokeWidth="3"
                                            strokeDasharray="6 4"
                                        />
                                        <circle
                                            cx="42"
                                            cy="42"
                                            r="14"
                                            fill="rgba(56,189,248,0.12)"
                                            stroke="#38bdf8"
                                            strokeWidth="2.5"
                                        />
                                        <path
                                            d="M60 60L78 78"
                                            stroke="#818cf8"
                                            strokeWidth="5"
                                            strokeLinecap="round"
                                        />
                                        <circle
                                            cx="76"
                                            cy="22"
                                            r="3"
                                            fill="#38bdf8"
                                        />
                                        <circle
                                            cx="20"
                                            cy="72"
                                            r="2.5"
                                            fill="#a78bfa"
                                        />
                                    </svg>
                                    <p className="text-sm font-semibold text-slate-200">
                                        No results found for &ldquo;{query}
                                        &rdquo;
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Try searching by product name, category,
                                        or tech stack:
                                    </p>
                                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                                        {POPULAR_SEARCHES.slice(0, 4).map(
                                            (term) => (
                                                <button
                                                    key={term}
                                                    type="button"
                                                    onClick={() =>
                                                        setQuery(term)
                                                    }
                                                    className="rounded-full border border-indigo-500/30 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-sky-300 hover:border-sky-400"
                                                >
                                                    {term}
                                                </button>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer Hint */}
                        <div className="flex items-center justify-between border-t border-indigo-500/15 bg-[#060b18]/90 px-4 py-2 text-[11px] text-slate-400">
                            <span>
                                Use <kbd className="text-slate-200">↑</kbd>{" "}
                                <kbd className="text-slate-200">↓</kbd> to
                                navigate,{" "}
                                <kbd className="text-slate-200">Enter</kbd> to
                                open
                            </span>
                            <span>
                                <kbd className="text-slate-200">Ctrl + K</kbd>{" "}
                                to toggle
                            </span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default CommandSearch;
