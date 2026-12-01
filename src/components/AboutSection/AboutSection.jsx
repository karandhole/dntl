
import { useEffect, useRef } from "react";
import "./AboutUs.css";

const AboutSection = () => {
    const logoRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const elements = [
            contentRef.current,
            logoRef.current
        ].filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        // Restart animation every time the element enters
                        entry.target.classList.remove("logos-visible");

                        // Force browser to restart CSS animation
                        void entry.target.offsetWidth;

                        entry.target.classList.add("logos-visible");
                    } else {
                        // Reset animation after leaving viewport
                        entry.target.classList.remove("logos-visible");
                    }
                });
            },
            {
                threshold: 0.2,
                rootMargin: "0px"
            }
        );

        elements.forEach((element) => {
            observer.observe(element);
        });

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <section className="about-section">
            <div className="about-container">

                {/* IMAGE */}
                <div className="about-image-wrapper">
                    <img
                        src="/images/about/about.jpg"
                        alt="Deepak Novochem Technologies Limited"
                        className="about-main-image"
                    />
                </div>

                {/* CONTENT */}
                <div
                    className="about-content"
                    ref={contentRef}
                >
                    <h2>
                        About Deepak Novochem
                        Technologies Limited
                    </h2>

                    <p
                        className="about-description"
                        style={{ paddingBottom: "20px" }}
                    >
                        Deepak Novochem Technologies Limited continues to
                        derive strength from the experienced promoters with
                        an established position in the organic chemical
                        segment, a niche product portfolio within the vertical
                        of specialized chemicals and a diversified customer
                        base across more than twenty countries.
                    </p>

                    <p className="about-description">
                        Customer needs are always varied. DNTL was established
                        with the main objective of adding greater value to
                        customers' products and realising the potential of
                        innovation. DNTL focuses on in-house developed
                        technological products, products based on green
                        chemistry and alternate technologies, and focuses on
                        niche markets as a key intermediate supplier to
                        advanced materials and life sciences products.
                    </p>

                    {/* DIVIDER */}
                    <div className="about-divider"></div>

                    {/* LOGOS */}
                    <div className="about-logos">
                        <div
                            className="about-logo-list"
                            ref={logoRef}
                        >
                            <img
                                src="/images/about/logo02.jpg"
                                alt="Association Logo 1"
                            />

                            <img
                                src="/images/about/logo3.png"
                                alt="Association Logo 2"
                            />

                            <h3>ZERO LIQUID DISCHARGE</h3>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;
