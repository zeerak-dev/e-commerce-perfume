"use client";

import Link from "next/link";
import { useStore } from "../providers/StoreProvider";

export default function CartDrawer({ open, onClose }) {
    const { cart, updateQty, removeFromCart, subtotal } = useStore();

    return (
        <>
            <div className={`drawer-overlay ${open ? "drawer-overlay-show" : ""}`} onClick={onClose} />
            <aside className={`cart-drawer ${open ? "cart-drawer-open" : ""}`}>
                <div className="drawer-head">
                    <h3>Your Cart</h3>
                    <button className="icon-button" onClick={onClose} aria-label="Close cart">
                        ×
                    </button>
                </div>

                <div className="drawer-body">
                    {cart.length === 0 ? (
                        <div className="empty-state">
                            <p>Your cart is currently empty.</p>
                            <Link href="/perfumes" className="outline-btn" onClick={onClose}>
                                Browse perfumes
                            </Link>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.slug} className="drawer-item">
                                <div
                                    className="drawer-color"
                                    style={{ background: item.bottle.colors[0] }}
                                    aria-hidden="true"
                                />
                                <div className="drawer-item-copy">
                                    <p>{item.name}</p>
                                    <span>${item.price.toFixed(2)}</span>
                                </div>

                                <div className="qty-row">
                                    <button onClick={() => updateQty(item.slug, item.qty - 1)}>-</button>
                                    <span>{item.qty}</span>
                                    <button onClick={() => updateQty(item.slug, item.qty + 1)}>+</button>
                                </div>

                                <button className="text-action" onClick={() => removeFromCart(item.slug)}>
                                    Remove
                                </button>
                            </div>
                        ))
                    )}
                </div>

                <div className="drawer-foot">
                    <div className="subtotal-row">
                        <span>Subtotal</span>
                        <strong>${subtotal.toFixed(2)}</strong>
                    </div>

                    <Link href="/cart" className="primary-btn full-btn" onClick={onClose}>
                        Go to Cart
                    </Link>
                </div>
            </aside>
        </>
    );
}