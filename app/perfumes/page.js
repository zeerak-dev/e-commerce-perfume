import ProductCard from "../components/ProductCard";
import Image from "next/image";
import Reveal from "../components/Reveal";
import SectionHeader from "../components/SectionHeader";
import { products } from "../data/products";

function sortProducts(items, sort) {
    const copy = [...items];

    switch (sort) {
        case "price-low":
            return copy.sort((a, b) => a.price - b.price);
        case "price-high":
            return copy.sort((a, b) => b.price - a.price);
        case "new":
            return copy.filter((item) => item.badges.includes("New"));
        case "best":
            return copy.filter((item) => item.badges.includes("Best Seller"));
        default:
            return copy;
    }
}

export default function PerfumesPage({ searchParams }) {
    const sort = searchParams?.sort || "featured";
    const category = searchParams?.category || "all";

    let filtered = [...products];

    if (category !== "all") {
        filtered = filtered.filter(
            (item) => item.category.toLowerCase() === category.toLowerCase()
        );
    }

    filtered = sortProducts(filtered, sort);

    return (
        <main className="shop-page">
            <section className="shop-hero">
                <div className="container shop-hero-grid">
                    <Reveal>
                        <div className="shop-hero-copy">
                            <span className="section-eyebrow">Luxury perfume collection</span>
                            <h1>Discover exquisite scents crafted for a premium olfactory experience</h1>
                            <p>
                                Browse signature perfumes, elevated oud blends, fresh modern classics, and
                                timeless best sellers designed for luxurious everyday wear.
                            </p>
                        </div>
                    </Reveal>

                    <Reveal delay={0.12}>
                        <div className="shop-hero-visual">
                            <Image
                                src="https://perfumehut.com.pk/wp-content/uploads/2025/10/lattafa-king-of-arabia-webiste-.jpg"
                                alt="Lattafa King of Arabia Perfume"
                                width={500}
                                height={600}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </Reveal>
                </div>
            </section>

            <section className="product-section">
                <div className="container">
                    <Reveal>
                        <SectionHeader
                            eyebrow="Shop perfumes"
                            title="Luxury fragrance collection"
                            subtitle="Choose from premium signature perfumes styled with rich presentation and modern product discovery."
                        />
                    </Reveal>

                    <div className="shop-toolbar">
                        <div className="toolbar-group">
                            <a className={`toolbar-chip ${category === "all" ? "active-chip" : ""}`} href="/perfumes">
                                All
                            </a>
                            <a
                                className={`toolbar-chip ${category === "oud" ? "active-chip" : ""}`}
                                href="/perfumes?category=oud"
                            >
                                Oud
                            </a>
                            <a
                                className={`toolbar-chip ${category === "floral" ? "active-chip" : ""}`}
                                href="/perfumes?category=floral"
                            >
                                Floral
                            </a>
                            <a
                                className={`toolbar-chip ${category === "amber" ? "active-chip" : ""}`}
                                href="/perfumes?category=amber"
                            >
                                Amber
                            </a>
                            <a
                                className={`toolbar-chip ${category === "fresh" ? "active-chip" : ""}`}
                                href="/perfumes?category=fresh"
                            >
                                Fresh
                            </a>
                        </div>

                        <div className="toolbar-group">
                            <a className={`toolbar-chip ${sort === "featured" ? "active-chip" : ""}`} href="/perfumes">
                                Featured
                            </a>
                            <a
                                className={`toolbar-chip ${sort === "best" ? "active-chip" : ""}`}
                                href={`/perfumes?sort=best${category !== "all" ? `&category=${category}` : ""}`}
                            >
                                Best Seller
                            </a>
                            <a
                                className={`toolbar-chip ${sort === "new" ? "active-chip" : ""}`}
                                href={`/perfumes?sort=new${category !== "all" ? `&category=${category}` : ""}`}
                            >
                                New
                            </a>
                            <a
                                className={`toolbar-chip ${sort === "price-low" ? "active-chip" : ""}`}
                                href={`/perfumes?sort=price-low${category !== "all" ? `&category=${category}` : ""}`}
                            >
                                Price ↑
                            </a>
                            <a
                                className={`toolbar-chip ${sort === "price-high" ? "active-chip" : ""}`}
                                href={`/perfumes?sort=price-high${category !== "all" ? `&category=${category}` : ""}`}
                            >
                                Price ↓
                            </a>
                        </div>
                    </div>

                    <div className="product-grid">
                        {filtered.map((product, index) => (
                            <Reveal key={product.slug} delay={(index % 4) * 0.05}>
                                <ProductCard product={product} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}