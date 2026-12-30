"use client";

import { useCallback, useEffect, useState } from "react";

export interface StoreItem {
    id: string;
    title: string;
    price: number;
    image?: string;
    category?: string;
    quantity?: number;
}

const WISHLIST_KEY = "digicraft_wishlist";
const CART_KEY = "digicraft_cart";
const STORE_EVENT = "digicraft:store-updated";

function readStorage(key: string): StoreItem[] {
    if (typeof window === "undefined") return [];
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function writeStorage(key: string, items: StoreItem[]) {
    if (typeof window === "undefined") return;
    try {
        window.localStorage.setItem(key, JSON.stringify(items));
        window.dispatchEvent(new CustomEvent(STORE_EVENT));
    } catch {
        // Ignore storage quota errors
    }
}

export function useMarketplaceStore() {
    const [wishlist, setWishlist] = useState<StoreItem[]>([]);
    const [cart, setCart] = useState<StoreItem[]>([]);

    const sync = useCallback(() => {
        setWishlist(readStorage(WISHLIST_KEY));
        setCart(readStorage(CART_KEY));
    }, []);

    useEffect(() => {
        sync();
        window.addEventListener(STORE_EVENT, sync);
        window.addEventListener("storage", sync);
        return () => {
            window.removeEventListener(STORE_EVENT, sync);
            window.removeEventListener("storage", sync);
        };
    }, [sync]);

    const removeFromWishlist = useCallback((id: string) => {
        const next = readStorage(WISHLIST_KEY).filter((item) => item.id !== id);
        writeStorage(WISHLIST_KEY, next);
    }, []);

    const removeFromCart = useCallback((id: string) => {
        const next = readStorage(CART_KEY).filter((item) => item.id !== id);
        writeStorage(CART_KEY, next);
    }, []);

    const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    return {
        wishlist,
        wishlistCount: wishlist.length,
        cart,
        cartCount,
        removeFromWishlist,
        removeFromCart,
    };
}
