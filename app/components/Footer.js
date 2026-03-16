import Link from "next/link";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-grid">
                <div>
                    <h3>Scabo Scents</h3>
                    <p>
                        A luxury perfume ecommerce experience designed with elegant visuals,
                        refined interactions, and premium product presentation.
                    </p>
                </div>

                <div>
                    <h4>Shop</h4>
                    <ul>
                        <li>
                            <Link href="/perfumes">Perfumes</Link>
                        </li>
                        <li>
                            <Link href="/wishlist">Wishlist</Link>
                        </li>
                        <li>
                            <Link href="/cart">Cart</Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4>Company</h4>
                    <ul>
                        <li>
                            <Link href="/about">About</Link>
                        </li>
                        <li>
                            <Link href="/perfumes?sort=best">Best Sellers</Link>
                        </li>
                        <li>
                            <Link href="/perfumes?sort=new">New Launches</Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4>Customer Care</h4>
                    <ul>
                        <li>
                            <a href="#">Shipping & Delivery</a>
                        </li>
                        <li>
                            <a href="#">Returns & Exchanges</a>
                        </li>
                        <li>
                            <a href="#">Track Order</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container footer-bottom-row">
                    <span>© 2026 Scabo Scents. All rights reserved.</span>
                    <span>Luxury perfume frontend concept built with Next.js</span>
                </div>
            </div>
        </footer>
    );
}