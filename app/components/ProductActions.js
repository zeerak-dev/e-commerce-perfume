"use client";

import { useStore } from "../providers/StoreProvider";

export default function ProductActions({ product }) {
    const { addToCart, toggleWishlist, isWishlisted } = useStore();
    const wished = isWishlisted(product.slug);

    return (
        <div className="product-actions-stack">
            <button className="primary-btn" onClick={() => addToCart(product)}>
                Add to Cart
            </button>

            <button className="outline-btn" onClick={() => toggleWishlist(product)}>
                {wished ? "Remove from Wishlist" : "Add to Wishlist"}
            </button>
        </div>
    );
}