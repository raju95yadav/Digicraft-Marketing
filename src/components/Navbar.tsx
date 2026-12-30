"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import {
    BookOpen,
    Bot,
    Briefcase,
    ChevronDownIcon,
    Heart,
    LayoutTemplate,
    Rocket,
    Search,
    ShoppingBag,
    ShoppingCart,
    Sparkles,
    Trash2,
    X,
} from "lucide-react";
import { useMarketplaceStore } from "@/lib/marketplaceStore";

const navItems = [
    { name: "Home", path: "/" },
    { name: "Marketplace", path: "/products", hasMegaMenu: true },
    { name: "Offers", path: "/offers" },
    { name: "About", path: "/about" },
    { name: "FAQ", path: "/faq" },
];

const productDropdownItems = [
    {
        name: "Digicraft Tech",
        href: "https://digicraft.one",
        logo: "https://www.digicraft.one/logo.svg",
    },
    {
        name: "Dbdash",
        href: "https://dbdash.live",
        logo: "https://www.dbdash.live/logo_noBg.png",
    },
    {
        name: "Digicraft Media",
        href: "https://media.digicraft.one",
        logo: "https://media.digicraft.one/logo.svg",
    },
];

interface MegaCategory {
    name: string;
    slug: string;
    description: string;
    icon: typeof ShoppingCart;
}

const DEFAULT_MEGA_CATEGORIES: MegaCategory[] = [
    {
        name: "E-Commerce",
        slug: "ecommerce",
        description: "Full-featured online stores & checkout flows",
        icon: ShoppingCart,
    },
    {
        name: "SaaS & Landing",
        slug: "landing",
        description: "High-converting startup & product pages",
        icon: LayoutTemplate,
    },
    {
        name: "Portfolio",
        slug: "portfolio",
        description: "Creative showcases for agencies & devs",
        icon: Briefcase,
    },
    {
        name: "Blog & CMS",
        slug: "blog",
        description: "SEO-ready publishing & content platforms",
        icon: BookOpen,
    },
    {
        name: "AI & Automation",
        slug: "ai",
        description: "Smart chatbots & workflow dashboards",
        icon: Bot,
    },
    {
        name: "Custom Solutions",
        slug: "custom",
        description: "Tailored full-stack software packages",
        icon: Sparkles,
    },
];

interface AutocompleteProduct {
    _id: string;
    title: string;
    category?: string;
    slug?: string;
}

const FALLBACK_SEARCH_ITEMS: AutocompleteProduct[] = [
    { _id: "ecommerce", title: "Modern E-Commerce Hub", category: "E-Commerce" },
    { _id: "portfolio", title: "Creative Portfolio Pro", category: "Portfolio" },
    { _id: "landing", title: "SaaS Business Launchpad", category: "Landing" },
    { _id: "blog", title: "Content & Blog CMS", category: "Blog" },
];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
    const [activePopover, setActivePopover] = useState<
        "wishlist" | "cart" | null
    >(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [isSearchFocused, setIsSearchFocused] = useState(false);
    const [allProducts, setAllProducts] = useState<AutocompleteProduct[]>(
        FALLBACK_SEARCH_ITEMS
    );
    const [megaCategories, setMegaCategories] = useState<MegaCategory[]>(
        DEFAULT_MEGA_CATEGORIES
    );

    const pathname = usePathname();
    const router = useRouter();
    const searchWrapperRef = useRef<HTMLDivElement>(null);
    const actionsWrapperRef = useRef<HTMLDivElement>(null);

    const {
        wishlist,
        wishlistCount,
        cart,
        cartCount,
        removeFromWishlist,
        removeFromCart,
    } = useMarketplaceStore();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const [prodRes, catRes] = await Promise.allSettled([
                    fetch("/api/products").then((r) =>
                        r.ok ? r.json() : null
                    ),
                    fetch("/api/categories").then((r) =>
                        r.ok ? r.json() : null
                    ),
                ]);

                if (
                    !cancelled &&
                    prodRes.status === "fulfilled" &&
                    prodRes.value?.success &&
                    Array.isArray(prodRes.value.data) &&
                    prodRes.value.data.length > 0
                ) {
                    setAllProducts(
                        prodRes.value.data.map(
                            (p: {
                                _id: string;
                                title: string;
                                category?: string;
                                seo?: { slug?: string };
                            }) => ({
                                _id: p._id,
                                title: p.title,
                                category: p.category,
                                slug: p.seo?.slug,
                            })
                        )
                    );
                }

                if (
                    !cancelled &&
                    catRes.status === "fulfilled" &&
                    catRes.value?.success &&
                    Array.isArray(catRes.value.data) &&
                    catRes.value.data.length > 0
                ) {
                    setMegaCategories(
                        catRes.value.data
                            .slice(0, 6)
                            .map((c: { name: string; slug: string }) => {
                                const match = DEFAULT_MEGA_CATEGORIES.find(
                                    (d) =>
                                        c.slug.includes(d.slug) ||
                                        d.name
                                            .toLowerCase()
                                            .includes(c.name.toLowerCase())
                                );
                                return {
                                    name: c.name,
                                    slug: c.slug,
                                    description:
                                        match?.description ??
                                        `Explore ${c.name} solutions`,
                                    icon: match?.icon ?? Rocket,
                                };
                            })
                    );
                }
            } catch {
                // Keep fallback items silently
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                searchWrapperRef.current &&
                !searchWrapperRef.current.contains(e.target as Node)
            ) {
                setIsSearchFocused(false);
            }
            if (
                actionsWrapperRef.current &&
                !actionsWrapperRef.current.contains(e.target as Node)
            ) {
                setActivePopover(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    const autocompleteResults = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return allProducts.slice(0, 5);
        return allProducts
            .filter(
                (item) =>
                    item.title.toLowerCase().includes(q) ||
                    (item.category && item.category.toLowerCase().includes(q))
            )
            .slice(0, 6);
    }, [searchQuery, allProducts]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const q = searchQuery.trim();
        setIsSearchFocused(false);
        setIsOpen(false);
        router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    };

    const isActive = (path: string) => {
        if (path === "/") return pathname === "/";
        if (path.startsWith("/#")) return false;
        return pathname.startsWith(path);
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? "bg-[#030712]/75 backdrop-blur-xl border-b border-indigo-500/20 shadow-lg shadow-indigo-950/40 py-2.5"
                    : "bg-transparent py-4"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between gap-4">
                    {/* Left: Animated Logo + Others Hover Dropdown */}
                    <div className="flex items-center gap-3 shrink-0">
                        <Link href="/" className="group flex items-center">
                            <motion.div
                                whileHover={{ scale: 1.07, rotate: -2 }}
                                whileTap={{ scale: 0.96 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 350,
                                    damping: 18,
                                }}
                                className="relative"
                            >
                                <Image
                                    src="/logo.svg"
                                    alt="DigiCraft"
                                    width={52}
                                    height={52}
                                    className="h-12 w-auto transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(56,189,248,0.6)]"
                                />
                            </motion.div>
                        </Link>

                        <div
                            className="relative hidden xl:block"
                            onMouseEnter={() => setIsDropdownOpen(true)}
                            onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                            <button
                                id="product-button"
                                title="Others"
                                type="button"
                                aria-expanded={isDropdownOpen}
                                onClick={() =>
                                    setIsDropdownOpen((prev) => !prev)
                                }
                                className="flex cursor-pointer items-center justify-center gap-1 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm transition-all hover:border-sky-400/45 hover:bg-indigo-500/20"
                            >
                                Others
                                <ChevronDownIcon
                                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                                        isDropdownOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 8 }}
                                        transition={{ duration: 0.18 }}
                                        className="absolute left-0 top-full pt-2 w-48 z-50"
                                    >
                                        <div className="rounded-xl shadow-xl shadow-indigo-950/60 bg-[#0B1120]/95 backdrop-blur-xl border border-indigo-500/25 overflow-hidden">
                                            <ul className="py-1.5">
                                                {productDropdownItems.map(
                                                    (item) => (
                                                        <li key={item.name}>
                                                            <a
                                                                href={item.href}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="flex items-center gap-2.5 px-3 py-2 text-slate-300 hover:bg-indigo-500/15 hover:text-sky-300 transition-colors rounded-lg mx-1"
                                                                onClick={() =>
                                                                    setIsDropdownOpen(
                                                                        false
                                                                    )
                                                                }
                                                            >
                                                                <img
                                                                    src={
                                                                        item.logo
                                                                    }
                                                                    alt={`${item.name} logo`}
                                                                    className="w-5 h-5 object-contain"
                                                                />
                                                                <span className="text-sm font-medium">
                                                                    {item.name}
                                                                </span>
                                                            </a>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Center: Nav Links + Mega Menu + Active Indicator */}
                    <div className="hidden lg:flex items-center space-x-6">
                        {navItems.map((item) => {
                            const active = isActive(item.path);
                            if (item.hasMegaMenu) {
                                return (
                                    <div
                                        key={item.path}
                                        className="relative"
                                        onMouseEnter={() =>
                                            setIsMegaMenuOpen(true)
                                        }
                                        onMouseLeave={() =>
                                            setIsMegaMenuOpen(false)
                                        }
                                    >
                                        <Link
                                            href={item.path}
                                            className={`relative flex items-center gap-1 py-1.5 text-sm font-medium transition-colors ${
                                                active
                                                    ? "text-sky-400"
                                                    : "text-slate-300 hover:text-white"
                                            }`}
                                        >
                                            {item.name}
                                            <ChevronDownIcon
                                                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                                    isMegaMenuOpen
                                                        ? "rotate-180 text-sky-400"
                                                        : ""
                                                }`}
                                            />
                                            {active && (
                                                <motion.span
                                                    layoutId="active-nav-indicator"
                                                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400"
                                                />
                                            )}
                                        </Link>

                                        <AnimatePresence>
                                            {isMegaMenuOpen && (
                                                <motion.div
                                                    initial={{
                                                        opacity: 0,
                                                        y: 10,
                                                        scale: 0.98,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        y: 0,
                                                        scale: 1,
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        y: 8,
                                                        scale: 0.98,
                                                    }}
                                                    transition={{
                                                        duration: 0.2,
                                                    }}
                                                    className="absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[540px] z-50"
                                                >
                                                    <div className="rounded-2xl border border-indigo-500/25 bg-[#0B1120]/95 p-4 shadow-2xl shadow-indigo-950/70 backdrop-blur-xl">
                                                        <div className="mb-3 flex items-center justify-between px-2">
                                                            <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                                                                Product Categories
                                                            </span>
                                                            <Link
                                                                href="/products"
                                                                onClick={() =>
                                                                    setIsMegaMenuOpen(
                                                                        false
                                                                    )
                                                                }
                                                                className="text-xs text-slate-400 hover:text-sky-300 transition-colors"
                                                            >
                                                                View all →
                                                            </Link>
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-2">
                                                            {megaCategories.map(
                                                                (cat) => {
                                                                    const Icon =
                                                                        cat.icon;
                                                                    return (
                                                                        <Link
                                                                            key={
                                                                                cat.slug
                                                                            }
                                                                            href={`/products?q=${encodeURIComponent(cat.slug)}`}
                                                                            onClick={() =>
                                                                                setIsMegaMenuOpen(
                                                                                    false
                                                                                )
                                                                            }
                                                                            className="group/cat flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-indigo-500/25 hover:bg-indigo-500/10"
                                                                        >
                                                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-500/10 text-sky-300 group-hover/cat:border-sky-400/40 group-hover/cat:text-sky-200">
                                                                                <Icon className="h-4 w-4" />
                                                                            </span>
                                                                            <div className="min-w-0">
                                                                                <p className="text-sm font-semibold text-slate-100 group-hover/cat:text-sky-300">
                                                                                    {
                                                                                        cat.name
                                                                                    }
                                                                                </p>
                                                                                <p className="text-xs text-slate-400 line-clamp-1">
                                                                                    {
                                                                                        cat.description
                                                                                    }
                                                                                </p>
                                                                            </div>
                                                                        </Link>
                                                                    );
                                                                }
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            }

                            return (
                                <Link
                                    key={item.path}
                                    href={item.path}
                                    className={`relative py-1.5 text-sm font-medium transition-colors ${
                                        active
                                            ? "text-sky-400"
                                            : "text-slate-300 hover:text-white"
                                    }`}
                                >
                                    {item.name}
                                    {active && (
                                        <motion.span
                                            layoutId="active-nav-indicator"
                                            className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Right: Autocomplete Search + Wishlist + Cart + Auth */}
                    <div className="hidden md:flex items-center gap-2.5">
                        {/* Search bar with autocomplete */}
                        <div
                            ref={searchWrapperRef}
                            className="relative w-48 lg:w-56"
                        >
                            <form
                                onSubmit={handleSearchSubmit}
                                className="relative flex items-center"
                            >
                                <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-sky-400/80" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onFocus={() => setIsSearchFocused(true)}
                                    onChange={(e) => {
                                        setSearchQuery(e.target.value);
                                        setIsSearchFocused(true);
                                    }}
                                    placeholder="Search assets..."
                                    aria-label="Search products"
                                    className="h-9 w-full rounded-full border border-indigo-500/25 bg-[#0B1120]/75 pl-8 pr-7 text-xs text-slate-100 placeholder-slate-400 backdrop-blur-md transition-all focus:border-sky-400/60 focus:outline-none focus:ring-1 focus:ring-sky-400/30"
                                />
                                {searchQuery && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchQuery("")}
                                        aria-label="Clear search"
                                        className="absolute right-2.5 text-slate-400 hover:text-white"
                                    >
                                        <X className="h-3 w-3" />
                                    </button>
                                )}
                            </form>

                            <AnimatePresence>
                                {isSearchFocused &&
                                    autocompleteResults.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 6 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 6 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-indigo-500/25 bg-[#0B1120]/95 p-1.5 shadow-2xl shadow-indigo-950/70 backdrop-blur-xl z-50"
                                        >
                                            <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                                                Suggestions
                                            </div>
                                            {autocompleteResults.map((item) => (
                                                <button
                                                    key={item._id}
                                                    type="button"
                                                    onClick={() => {
                                                        setIsSearchFocused(
                                                            false
                                                        );
                                                        const target =
                                                            item.slug ||
                                                            item._id;
                                                        const isFallback =
                                                            FALLBACK_SEARCH_ITEMS.some(
                                                                (f) =>
                                                                    f._id ===
                                                                    item._id
                                                            );
                                                        router.push(
                                                            isFallback
                                                                ? `/products?q=${encodeURIComponent(item.title)}`
                                                                : `/products/${target}`
                                                        );
                                                    }}
                                                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs text-slate-200 transition-colors hover:bg-indigo-500/15 hover:text-sky-300"
                                                >
                                                    <span className="truncate font-medium">
                                                        {item.title}
                                                    </span>
                                                    {item.category && (
                                                        <span className="ml-2 shrink-0 rounded bg-indigo-500/15 px-1.5 py-0.5 text-[10px] text-sky-300">
                                                            {item.category}
                                                        </span>
                                                    )}
                                                </button>
                                            ))}
                                        </motion.div>
                                    )}
                            </AnimatePresence>
                        </div>

                        {/* Wishlist & Cart Counters */}
                        <div
                            ref={actionsWrapperRef}
                            className="relative flex items-center gap-1.5"
                        >
                            <button
                                type="button"
                                aria-label="Wishlist"
                                onClick={() =>
                                    setActivePopover((prev) =>
                                        prev === "wishlist" ? null : "wishlist"
                                    )
                                }
                                className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/70 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                            >
                                <Heart className="h-4 w-4" />
                                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 px-1 text-[10px] font-bold text-white">
                                    {wishlistCount}
                                </span>
                            </button>

                            <button
                                type="button"
                                aria-label="Shopping Cart"
                                onClick={() =>
                                    setActivePopover((prev) =>
                                        prev === "cart" ? null : "cart"
                                    )
                                }
                                className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/70 text-slate-300 transition-colors hover:border-sky-400/50 hover:text-sky-300"
                            >
                                <ShoppingBag className="h-4 w-4" />
                                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-1 text-[10px] font-bold text-white">
                                    {cartCount}
                                </span>
                            </button>

                            {/* Quick-view Popover for Wishlist / Cart */}
                            <AnimatePresence>
                                {activePopover && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 8 }}
                                        transition={{ duration: 0.16 }}
                                        className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-indigo-500/25 bg-[#0B1120]/95 p-3 shadow-2xl shadow-indigo-950/70 backdrop-blur-xl z-50"
                                    >
                                        <div className="mb-2 flex items-center justify-between border-b border-indigo-500/15 pb-2">
                                            <span className="text-xs font-semibold text-slate-100">
                                                {activePopover === "wishlist"
                                                    ? `Wishlist (${wishlistCount})`
                                                    : `Cart (${cartCount})`}
                                            </span>
                                            <Link
                                                href="/products"
                                                onClick={() =>
                                                    setActivePopover(null)
                                                }
                                                className="text-[11px] text-sky-400 hover:underline"
                                            >
                                                Browse
                                            </Link>
                                        </div>

                                        {(activePopover === "wishlist"
                                            ? wishlist
                                            : cart
                                        ).length === 0 ? (
                                            <p className="py-4 text-center text-xs text-slate-400">
                                                {activePopover === "wishlist"
                                                    ? "No saved items yet."
                                                    : "Your cart is empty."}
                                            </p>
                                        ) : (
                                            <div className="max-h-56 space-y-2 overflow-y-auto">
                                                {(activePopover === "wishlist"
                                                    ? wishlist
                                                    : cart
                                                ).map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="flex items-center justify-between gap-2 rounded-lg border border-indigo-500/15 bg-indigo-500/5 px-2.5 py-2"
                                                    >
                                                        <div className="min-w-0">
                                                            <p className="truncate text-xs font-medium text-slate-100">
                                                                {item.title}
                                                            </p>
                                                            <p className="text-[11px] text-sky-300">
                                                                ₹
                                                                {item.price.toLocaleString()}
                                                            </p>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            aria-label="Remove item"
                                                            onClick={() =>
                                                                activePopover ===
                                                                "wishlist"
                                                                    ? removeFromWishlist(
                                                                          item.id
                                                                      )
                                                                    : removeFromCart(
                                                                          item.id
                                                                      )
                                                            }
                                                            className="text-slate-400 hover:text-red-400"
                                                        >
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Login / Register Buttons */}
                        <div className="flex items-center gap-2">
                            <Link
                                href="/login"
                                className="rounded-full border border-indigo-400/35 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/60 hover:bg-indigo-500/15 hover:text-white"
                            >
                                Login
                            </Link>
                            <Link
                                href="/contact"
                                className="rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 px-4 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-500/25 transition-all hover:shadow-lg hover:shadow-indigo-500/40"
                            >
                                Register
                            </Link>
                        </div>
                    </div>

                    {/* Mobile: Counters + Hamburger Button */}
                    <div className="flex items-center gap-2 md:hidden">
                        <Link
                            href="/products"
                            aria-label="Wishlist"
                            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/70 text-slate-200"
                        >
                            <Heart className="h-4 w-4" />
                            <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-500 px-1 text-[10px] font-bold text-white">
                                {wishlistCount}
                            </span>
                        </Link>
                        <Link
                            href="/products"
                            aria-label="Cart"
                            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120]/70 text-slate-200"
                        >
                            <ShoppingBag className="h-4 w-4" />
                            <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-sky-500 px-1 text-[10px] font-bold text-white">
                                {cartCount}
                            </span>
                        </Link>
                        <button
                            type="button"
                            aria-label="Toggle Menu"
                            className="p-2 focus:outline-none"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <div
                                className={`mb-1.5 h-0.5 w-6 bg-white transition-all ${
                                    isOpen
                                        ? "translate-y-2 rotate-45 transform"
                                        : ""
                                }`}
                            />
                            <div
                                className={`mb-1.5 h-0.5 w-6 bg-white transition-all ${
                                    isOpen ? "opacity-0" : ""
                                }`}
                            />
                            <div
                                className={`h-0.5 w-6 bg-white transition-all ${
                                    isOpen
                                        ? "-translate-y-2 -rotate-45 transform"
                                        : ""
                                }`}
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Hamburger Slide Drawer */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 top-0 z-40 bg-[#030712]/70 backdrop-blur-sm md:hidden"
                        />
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{
                                type: "spring",
                                stiffness: 320,
                                damping: 32,
                            }}
                            className="fixed right-0 top-0 bottom-0 z-50 w-72 border-l border-indigo-500/25 bg-[#0B1120]/95 p-6 shadow-2xl backdrop-blur-xl md:hidden"
                        >
                            <div className="mb-6 flex items-center justify-between">
                                <span className="text-sm font-bold text-sky-400">
                                    Menu
                                </span>
                                <button
                                    type="button"
                                    aria-label="Close menu"
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-full p-1 text-slate-400 hover:bg-indigo-500/20 hover:text-white"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <form
                                onSubmit={handleSearchSubmit}
                                className="relative mb-6 flex items-center"
                            >
                                <Search className="pointer-events-none absolute left-3 h-4 w-4 text-sky-400" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Search products..."
                                    className="h-10 w-full rounded-full border border-indigo-500/25 bg-[#030712]/80 pl-9 pr-4 text-sm text-white placeholder-slate-400 focus:border-sky-400 focus:outline-none"
                                />
                            </form>

                            <div className="space-y-2">
                                {navItems.map((item) => {
                                    const active = isActive(item.path);
                                    return (
                                        <Link
                                            key={item.path}
                                            href={item.path}
                                            onClick={() => setIsOpen(false)}
                                            className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                                                active
                                                    ? "bg-indigo-500/20 text-sky-300 border border-indigo-500/30"
                                                    : "text-slate-300 hover:bg-indigo-500/10 hover:text-white"
                                            }`}
                                        >
                                            <span>{item.name}</span>
                                            {active && (
                                                <span className="h-2 w-2 rounded-full bg-sky-400" />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-2.5 border-t border-indigo-500/20 pt-6">
                                <Link
                                    href="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-full border border-indigo-400/40 py-2 text-center text-xs font-semibold text-slate-200 hover:bg-indigo-500/15"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/contact"
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 py-2 text-center text-xs font-semibold text-white"
                                >
                                    Register
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
