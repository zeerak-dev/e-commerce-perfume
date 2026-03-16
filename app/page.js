import Hero from "./components/Hero";
import SectionHeader from "./components/SectionHeader";
import ProductCard from "./components/ProductCard";
import Newsletter from "./components/Newsletter";
import Reveal from "./components/Reveal";
import { products } from "./data/products";

export default function HomePage() {
    const bestSellers = products.filter((item) => item.badges.includes("Best Seller")).slice(0, 4);
    const newLaunches = products.filter((item) => item.badges.includes("New")).slice(0, 6);

    return (
        <main>
            <Hero />

            <section className="product-section">
                <div className="container">
                    <Reveal>
                        <SectionHeader
                            eyebrow="Featured edit"
                            title="Best Sellers"
                            subtitle="A luxury selection of house favorites designed to stand out on vanity shelves and in unforgettable first impressions."
                            centered
                        />
                    </Reveal>

                    <div className="product-grid">
                        {bestSellers.map((product, index) => (
                            <Reveal key={product.slug} delay={index * 0.06}>
                                <ProductCard product={product} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="product-section alt-surface">
                <div className="container">
                    <Reveal>
                        <SectionHeader
                            eyebrow="Fresh arrivals"
                            title="New Launches"
                            subtitle="A premium selection of new perfumes introduced with elegant visual styling and luxurious presentation."
                            centered
                        />
                    </Reveal>

                    <div className="product-grid">
                        {newLaunches.map((product, index) => (
                            <Reveal key={product.slug} delay={index * 0.06}>
                                <ProductCard product={product} />
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <Newsletter />
        </main>
    );
}