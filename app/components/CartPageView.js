"use client";

import Link from "next/link";
import { useStore } from "../providers/StoreProvider";

export default function CartPageView() {
    const { cart, updateQty, removeFromCart, subtotal } = useStore();

    if (!cart.length) {
        return (
            <div className="empty-page-state">
                <h1>Your cart is empty</h1>
                <p>Add a perfume to begin your luxury shopping experience.</p>
                <Link href="/perfumes" className="primary-btn">
                    Shop Perfumes
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-page-grid">
            <div className="cart-list-card">
                <div className="section-heading">
                    <span className="section-eyebrow">Shopping bag</span>
                    <h1>Your Cart</h1>
                </div>

                <div className="cart-line-list">
                    {cart.map((item) => (
                        <div className="cart-line-item" key={item.slug}>
                            <div
                                className="cart-line-thumb"
                                style={{ background: `linear-gradient(180deg, ${item.bottle.colors[0]}, ${item.bottle.colors[1]})` }}
                            />
                            <div className="cart-line-copy">
                                <h3>{item.name}</h3>
                                <p>{item.category} fragrance</p>
                                <span>${item.price.toFixed(2)}</span>
                            </div>

                            <div className="qty-row qty-row-large">
                                <button onClick={() => updateQty(item.slug, item.qty - 1)}>-</button>
                                <span>{item.qty}</span>
                                <button onClick={() => updateQty(item.slug, item.qty + 1)}>+</button>
                            </div>

                            <button className="text-action" onClick={() => removeFromCart(item.slug)}>
                                Remove
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <aside className="summary-card">
                <h3>Order Summary</h3>

                <div className="summary-row">
                    <span>Items</span>
                    <span>{cart.reduce((sum, item) => sum + item.qty, 0)}</span>
                </div>

                <div className="summary-row">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>

                <div className="summary-row total-row">
                    <strong>Total</strong>
                    <strong>${subtotal.toFixed(2)}</strong>
                </div>

                <button className="primary-btn full-btn">Proceed to Checkout</button>
                <Link href="/perfumes" className="outline-btn full-btn">
                    Continue Shopping
                </Link>
            </aside>
        </div>
    );
}