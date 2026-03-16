import Reveal from "./Reveal";

export default function Newsletter() {
    return (
        <section className="newsletter-section">
            <div className="container">
                <Reveal>
                    <div className="newsletter-card">
                        <div>
                            <span className="section-eyebrow">Private updates</span>
                            <h2>Subscribe for launches, exclusive drops, and scent stories</h2>
                        </div>

                        <form className="newsletter-form">
                            <input type="email" placeholder="Email address" />
                            <button type="button" className="primary-btn">
                                Sign Up
                            </button>
                        </form>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}