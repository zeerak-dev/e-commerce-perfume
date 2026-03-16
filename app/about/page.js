import Reveal from "../components/Reveal";

export default function AboutPage() {
    return (
        <main className="inner-page">
            <div className="container narrow-container">
                <Reveal>
                    <div className="page-heading">
                        <span className="section-eyebrow">About Scabo Scents</span>
                        <h1>Luxury fragrances with a modern retail experience</h1>
                        <p>
                            Scabo Scents is a premium perfume storefront concept created for refined,
                            detail-driven fragrance shopping. Our vision is simple: pair elegant scent
                            storytelling with a luxurious digital experience that feels calm, rich, and
                            beautifully curated.
                        </p>
                    </div>
                </Reveal>

                <div className="about-grid">
                    <Reveal delay={0.06}>
                        <article className="about-card">
                            <h3>Our Philosophy</h3>
                            <p>
                                We believe fragrance is deeply personal. Every bottle should feel like an
                                object of beauty, and every shopping journey should feel intentional,
                                sophisticated, and effortless.
                            </p>
                        </article>
                    </Reveal>

                    <Reveal delay={0.12}>
                        <article className="about-card">
                            <h3>Our Standard</h3>
                            <p>
                                From visual presentation to product discovery, Scabo Scents is designed to
                                reflect luxury at every touchpoint through clean composition, premium
                                spacing, and elegant interaction design.
                            </p>
                        </article>
                    </Reveal>

                    <Reveal delay={0.18}>
                        <article className="about-card">
                            <h3>Our Focus</h3>
                            <p>
                                We focus on signature perfumes, timeless scent categories, and an elevated
                                ecommerce experience that allows premium products to speak with clarity and
                                confidence.
                            </p>
                        </article>
                    </Reveal>
                </div>
            </div>
        </main>
    );
}