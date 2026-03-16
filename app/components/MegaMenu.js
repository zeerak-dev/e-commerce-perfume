import Link from "next/link";

export default function MegaMenu({ open }) {
    return (
        <div className={`mega-menu ${open ? "mega-menu-open" : ""}`}>
            <div className="container mega-menu-grid">
                <div>
                    <h4>Type</h4>
                    <ul>
                        <li>
                            <Link href="/perfumes?category=oud">Oud</Link>
                        </li>
                        <li>
                            <Link href="/perfumes?category=floral">Floral</Link>
                        </li>
                        <li>
                            <Link href="/perfumes?category=amber">Amber</Link>
                        </li>
                        <li>
                            <Link href="/perfumes?category=fresh">Fresh</Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4>Collections</h4>
                    <ul>
                        <li>
                            <Link href="/perfumes?sort=best">Best Sellers</Link>
                        </li>
                        <li>
                            <Link href="/perfumes?sort=new">New Launches</Link>
                        </li>
                        <li>
                            <Link href="/perfumes">Signature Collection</Link>
                        </li>
                        <li>
                            <Link href="/perfumes?category=amber">Golden Amber</Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4>Luxury Picks</h4>
                    <ul>
                        <li>
                            <Link href="/product/oud-royale">Oud Royale</Link>
                        </li>
                        <li>
                            <Link href="/product/rose-noire">Rose Noire</Link>
                        </li>
                        <li>
                            <Link href="/product/vanilla-silk">Vanilla Silk</Link>
                        </li>
                        <li>
                            <Link href="/product/amber-noir">Amber Noir</Link>
                        </li>
                    </ul>
                </div>

                <div className="mega-menu-promo">
                    <div className="mega-promo-visual">
                        <div className="mega-bottle" />
                    </div>
                    <span className="section-eyebrow">Featured perfume</span>
                    <h4>Patchouli Lumière</h4>
                    <p>Fresh green sophistication with bright citrus and smooth woody depth.</p>
                </div>
            </div>
        </div>
    );
}