import Link from "next/link";
import Image from "next/image";
import Reveal from "./Reveal";

export default function Hero() {
    return (
        <section className="hero-section">
            <div className="container hero-grid">
                <Reveal>
                    <div className="hero-copy">
                        <span className="hero-eyebrow">Luxury perfume house</span>
                        <h1 className="hero-title">Crafted fragrances for a refined and unforgettable presence</h1>
                        <p className="hero-description">
                            Discover premium perfumes designed with a modern luxury aesthetic,
                            elegant presentation, and a smooth shopping experience inspired by
                            timeless fragrance houses.
                        </p>

                        <div className="hero-actions">
                            <Link href="/perfumes" className="primary-btn">
                                Shop Perfumes
                            </Link>
                            <Link href="/perfumes?sort=best" className="outline-btn">
                                Explore Best Sellers
                            </Link>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.12}>
                    <div className="hero-visual">
                        <div className="hero-image-container">
                            <Image
                                src="https://perfumehut.com.pk/wp-content/uploads/2025/10/lattafa-king-of-arabia-webiste-.jpg"
                                alt="Lattafa King of Arabia Perfume"
                                width={600}
                                height={700}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                priority
                            />
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}