import ProductActions from "../../components/ProductActions";
import ProductBottle from "../../components/ProductBottle";
import Reveal from "../../components/Reveal";
import ProductCard from "../../components/ProductCard";
import { getProductBySlug, products } from "../../data/products";

export function generateMetadata({ params }) {
    const product = getProductBySlug(params.slug);

    return {
        title: product ? `${product.name} | Scabo Scents` : "Product | Scabo Scents",
    };
}

export default function ProductDetailPage({ params }) {
    const product = getProductBySlug(params.slug);

    if (!product) {
        return (
            <main className="inner-page">
                <div className="container narrow-container">
                    <div className="page-heading">
                        <h1>Product not found</h1>
                        <p>The perfume you are looking for could not be found.</p>
                    </div>
                </div>
            </main>
        );
    }

    const related = products
        .filter((item) => item.slug !== product.slug && item.category === product.category)
        .slice(0, 4);

    return (
        <main className="inner-page">
            <div className="container">
                <div className="product-detail-grid">
                    <Reveal>
                        <div className="product-detail-visual">
                            <div className="product-detail-stage">
                                <ProductBottle product={product} large />
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.08}>
                        <div className="product-detail-copy">
                            <div className="badge-row">
                                {product.badges.map((badge) => (
                                    <span className="product-badge" key={badge}>
                                        {badge}
                                    </span>
                                ))}
                            </div>

                            <h1>{product.name}</h1>
                            <p className="product-price-large">${product.price.toFixed(2)}</p>
                            <p className="product-description">{product.description}</p>

                            <div className="notes-card">
                                <h3>Fragrance Notes</h3>
                                <ul>
                                    {product.notes.map((note) => (
                                        <li key={note}>{note}</li>
                                    ))}
                                </ul>
                            </div>

                            <ProductActions product={product} />

                            <div className="product-meta">
                                <div>
                                    <span>Category</span>
                                    <strong>{product.category}</strong>
                                </div>
                                <div>
                                    <span>Size</span>
                                    <strong>{product.size}</strong>
                                </div>
                                <div>
                                    <span>Type</span>
                                    <strong>Eau de Parfum</strong>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <section className="related-section">
                    <Reveal>
                        <div className="section-heading centered-heading">
                            <span className="section-eyebrow">You may also like</span>
                            <h2>Related perfumes</h2>
                        </div>
                    </Reveal>

                    <div className="product-grid">
                        {related.map((item, index) => (
                            <Reveal key={item.slug} delay={index * 0.06}>
                                <ProductCard product={item} />
                            </Reveal>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}