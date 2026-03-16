"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useStore } from "../providers/StoreProvider";
import MegaMenu from "./MegaMenu";
import CartDrawer from "./CartDrawer";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const { cart, wishlist } = useStore();

    const cartCount = useMemo(
        () => cart.reduce((sum, item) => sum + item.qty, 0),
        [cart]
    );

    return (
        <>
            <header className="site-header">
                <div className="topbar">
                    <div className="container topbar-row">
                        <div className="search-shell">
                            <span className="search-icon">⌕</span>
                            <input type="text" placeholder="What are you looking for?" />
                        </div>

                        <Link href="/" className="brand-logo">
                            Scabo Scents
                        </Link>

                        <div className="header-icons">
                            <Link href="/wishlist" className="header-icon-link" aria-label="Wishlist">
                                ♡
                                <span className="header-count">{wishlist.length}</span>
                            </Link>

                            <button
                                className="header-icon-link icon-button"
                                onClick={() => setCartOpen(true)}
                                aria-label="Open cart"
                            >
                                🛒
                                <span className="header-count">{cartCount}</span>
                            </button>
                        </div>
                    </div>
                </div>

                <nav className="main-nav">
                    <div className="container nav-row">
                        <Link href="/">Home</Link>
                        <Link href="/about">About</Link>
                        <Link href="/perfumes?sort=new">New Launches</Link>
                        <Link href="/perfumes?sort=best">Best Sellers</Link>

                        <div
                            className="nav-perfumes-trigger"
                            onMouseEnter={() => setMenuOpen(true)}
                            onMouseLeave={() => setMenuOpen(false)}
                        >
                            <Link href="/perfumes">Perfumes</Link>
                            <MegaMenu open={menuOpen} />
                        </div>

                        <Link href="/perfumes">Shop</Link>
                        <Link href="/wishlist">Wishlist</Link>
                    </div>
                </nav>
            </header>

            <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
        </>
    );
}