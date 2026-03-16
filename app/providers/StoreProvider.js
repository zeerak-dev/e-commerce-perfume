"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        try {
            const savedCart = window.localStorage.getItem("scabo-cart");
            const savedWishlist = window.localStorage.getItem("scabo-wishlist");

            if (savedCart) setCart(JSON.parse(savedCart));
            if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
        } catch { }
    }, []);

    useEffect(() => {
        try {
            window.localStorage.setItem("scabo-cart", JSON.stringify(cart));
        } catch { }
    }, [cart]);

    useEffect(() => {
        try {
            window.localStorage.setItem("scabo-wishlist", JSON.stringify(wishlist));
        } catch { }
    }, [wishlist]);

    const addToCart = (product) => {
        setCart((current) => {
            const exists = current.find((item) => item.slug === product.slug);

            if (exists) {
                return current.map((item) =>
                    item.slug === product.slug ? { ...item, qty: item.qty + 1 } : item
                );
            }

            return [...current, { ...product, qty: 1 }];
        });
    };

    const removeFromCart = (slug) => {
        setCart((current) => current.filter((item) => item.slug !== slug));
    };

    const updateQty = (slug, qty) => {
        if (qty <= 0) {
            removeFromCart(slug);
            return;
        }

        setCart((current) =>
            current.map((item) => (item.slug === slug ? { ...item, qty } : item))
        );
    };

    const toggleWishlist = (product) => {
        setWishlist((current) => {
            const exists = current.find((item) => item.slug === product.slug);
            if (exists) {
                return current.filter((item) => item.slug !== product.slug);
            }
            return [...current, product];
        });
    };

    const isWishlisted = (slug) => wishlist.some((item) => item.slug === slug);

    const subtotal = useMemo(
        () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
        [cart]
    );

    const value = {
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQty,
        toggleWishlist,
        isWishlisted,
        subtotal,
    };

    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
    return useContext(StoreContext);
}