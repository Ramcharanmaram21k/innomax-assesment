import React, { useEffect, useRef } from "react";
import "./Home.css";
import logo from "../../assets/Ongolebulls_Hero_Section_Image.png"

export default function HomeSection() {
    const rootRef = useRef(null);

    useEffect(() => {
        const el = rootRef.current;
        if (el) el.classList.add("is-visible");
    }, []);

    return (
        <section className="home-section" ref={rootRef}>
            <div className="home-container">
                <div className="home-left">
                    <p className="welcome-text">Welcome to Ongolebulls</p>

                    <h1 className="main-heading">
                        Smarter Wealth. <br /> Bigger Future.
                    </h1>

                    <p className="sub-text">
                        Personalized strategies for Mutual Funds, PMS, and Investment
                        Banking designed for growth and security.
                    </p>

                    <div className="btn-group">
                        <a href="#strategy" className="primary-btn">
                            Get Your Wealth Strategy Now
                        </a>
                        <a href="#book" className="secondary-btn">
                            Book an Appointment
                        </a>
                    </div>



                </div>

                <div className="home-right">
                    <img
                        src={logo}
                        alt="Bull Illustration"
                        className="hero-img"
                        loading="lazy"
                    />
                </div>
            </div>

            <div className="features-container">
                <div className="feature-card">
                    <div className="feature-icon">📈</div>
                    <h3>Tailored Wealth Solutions</h3>
                    <p>Smart investing plans for HNIs, professionals & business owners.</p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">🔓</div>
                    <h3>Path to Financial Freedom</h3>
                    <p>Create wealth that works for your future — secure and sustainable.</p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon">🔁</div>
                    <h3>360° Financial Planning</h3>
                    <p>From SIPs to IPOs — we guide every step of your journey.</p>
                </div>
            </div>
        </section>
    );
}
