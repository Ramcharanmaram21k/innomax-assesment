import React from "react";
import "./FinanceCard.css";
import logo1 from "../../assets/s.png";
import logo2 from '../../assets/stocks.png'
import logo3 from '../../assets/sip-image.png'
import logo4 from '../../assets/investment-banking.png'

const FinanceCard = () => {
    const services = [
        {
            title: "Wealth Management",
            desc: "We provide personalized wealth management strategies focused on long-term growth, asset allocation, and risk management to ensure your wealth is protected and maximized.",
            img: logo1, //
        },
        {
            title: "Investment Planning",
            desc: "Our investment planning services offer both active and passive portfolio management to help you make informed decisions, maximize returns, and minimize risks.",
            img: logo4,
        },
        {
            title: "Systematic Investment Plan (SIP)",
            desc: "Start building wealth with SIPs—a disciplined, affordable way to invest in mutual funds and stocks, ensuring steady growth over time.",
            img: logo3,
        },
        {
            title: "Investment Banking",
            desc: "From capital raising to mergers and acquisitions, our investment banking services offer strategic insights and tailored solutions for businesses and startups.",
            img: logo4,
        },
        {
            title: "HNI & Family Office Services",
            desc: "We offer exclusive services for high net worth individuals (HNIs), including estate planning, tax optimization, and succession planning to protect and grow your wealth across generations.",
            img: "https://images.unsplash.com/photo-1579621970795-87facc2f976d",
        },
        {
            title: "Stock Market & Bond Investment",
            desc: "We offer expert guidance in the stock market and bond investments to help you diversify your portfolio and make informed decisions.",
            img: logo2,
        },
        {
            title: "Digital Investment Platforms",
            desc: "Our easy-to-use digital investment platforms provide real-time access to stocks, bonds, and mutual funds, making it simple to manage your portfolio on the go.",
            img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf",
        },
        {
            title: "Tax Optimization & Estate Planning",
            desc: "Minimize tax liabilities and secure your legacy with our tax optimization strategies and estate planning services, ensuring your wealth is passed on efficiently.",
            img: "https://images.unsplash.com/photo-1554224154-22dec7ec8818",
        },
    ];

    return (
        <section className="financial-services">
            <h2 className="section-title">Our Financial Services</h2>
            <div className="services-grid">
                {services.map((service, index) => (
                    <div key={index} className="service-card">
                        <img
                            src={service.img}
                            alt={service.title}
                            className="service-image"
                        />
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-desc">{service.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default FinanceCard;
