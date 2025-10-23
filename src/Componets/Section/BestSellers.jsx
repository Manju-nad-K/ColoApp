import React from "react";
import "./BestSellers.css";

const products = [
    {
        id: 1,
        name: "Fujifilm X100T 16 MP Digital Camera (Silver)",
        price: 520.0,
        oldPrice: 590.0,
        img: "product_6.png",
        tag: "-$20",
        tagColor: "red",
    },
    {
        id: 2,
        name: "Samsung CF591 Series Curved 27-Inch FHD Monitor",
        price: 610.0,
        img: "product_2.png",
        tag: "NEW",
        tagColor: "green",
    },
    {
        id: 3,
        name: "Blue Yeti USB Microphone Blackout Edition",
        price: 120.0,
        img: "product_3.png",
    },
    {
        id: 4,
        name: "DYMO LabelWriter 450 Turbo Thermal Label Printer",
        price: 410.0,
        img: "product_4.png",
        tag: "SALE",
        tagColor: "red",
    },
];

const deliveryInfo = [
    {
        id: 1,
        icon: "🚚",
        title: "FREE SHIPPING",
        desc: "Suffered Alteration in Some Form",
    },
    {
        id: 2,
        icon: "💵",
        title: "CASH ON DELIVERY",
        desc: "The Internet Tend To Repeat",
    },
    {
        id: 3,
        icon: "🔁",
        title: "45 DAYS RETURN",
        desc: "Making It Look Like Readable",
    },
    {
        id: 4,
        icon: "⏰",
        title: "OPENING ALL WEEK",
        desc: "8AM – 09PM",
    },
];

const BestSellers = () => {
    return (
        <>
            <div className="bestsellers-container">
                <h2 className="bestsellers-title">Best Sellers</h2>
                <div className="underline"></div>
                <div className="products-wrapper">
                    {products.map((product) => (
                        <div key={product.id} className="product-card">
                            <div className="img-wrapper">
                                {product.tag && (
                                    <span
                                        className={`tag ${product.tagColor === "red" ? "tag-red" : "tag-green"
                                            }`}
                                    >
                                        {product.tag}
                                    </span>
                                )}
                                <img src={product.img} alt={product.name} />
                            </div>
                            <h4 className="product-name">{product.name}</h4>
                            <div className="price-section">
                                <span className="price">${product.price.toFixed(2)}</span>
                                {product.oldPrice && (
                                    <span className="old-price">
                                        ${product.oldPrice.toFixed(2)}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Delivery Info Section */}
            <div className="delivery-section">
                {deliveryInfo.map((info) => (
                    <div key={info.id} className="delivery-card">
                        <div className="delivery-icon">{info.icon}</div>
                        <div className="delivery-text">
                            <h4>{info.title}</h4>
                            <p>{info.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default BestSellers;
