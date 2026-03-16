"use client";

import Link from "next/link";
import { useStore } from "../providers/StoreProvider";
import ProductCard from "./ProductCard";

export default function WishlistPageView() {
    const { wishlist } = useStore();

    if (!wishlist.length) {
        return (
            <div className="empty-page-state">
                <h1>Your wishlist is empty</h1>
                <p>Save your favorite perfumes and revisit them anytime.</p>
                <Link href="/perfumes" className="primary-btn">
                    Explore Perfumes
                </Link>
            </div>
        );
    }

    return (
        <>
            <div className="section-heading">
                <span className="section-eyebrow">Saved perfumes</span>
                <h1>Wishlist</h1>
                <p>Your luxury fragrance shortlist in one elegant place.</p>
            </div>

            <div className="product-grid">
                {wishlist.map((product) => (
                    <ProductCard product={product} key={product.slug} />
                ))}
            </div>
        </>
    );
}