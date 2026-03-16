"use client";

import Link from "next/link";
import Image from "next/image";
import ProductBottle from "./ProductBottle";
import { useStore } from "../providers/StoreProvider";

export default function ProductCard({ product }) {
    const { addToCart, toggleWishlist, isWishlisted } = useStore();
    const wished = isWishlisted(product.slug);

    return (
        <article className="product-card">
            <div className="product-badge-row">
                {product.badges.map((badge) => (
                    <span key={badge} className="product-badge">
                        {badge}
                    </span>
                ))}
            </div>

            <Link href={`/product/${product.slug}`} className="product-visual-link">
                {product.image ? (
                    <Image 
                        src={product.image} 
                        alt={product.name}
                        width={300}
                        height={400}
                        style={{ objectFit: 'cover', width: '100%', height: 'auto' }}
                    />
                ) : (
                    <ProductBottle product={product} />
                )}
            </Link>

            <div className="product-copy">
                <Link href={`/product/${product.slug}`} className="product-name">
                    {product.name}
                </Link>
                <p className="product-price">${product.price.toFixed(2)}</p>
            </div>

            <div className="product-actions">
                <button className="primary-pill-btn" onClick={() => addToCart(product)}>
                    Add to Cart
                </button>
                <button className="secondary-pill-btn" onClick={() => toggleWishlist(product)}>
                    {wished ? "Wishlisted" : "Wishlist"}
                </button>
            </div>
        </article>
    );
}