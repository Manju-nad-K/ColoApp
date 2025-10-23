import React, { useState } from "react";
import "./NewArrivals.css";

const products = [
    {
        id: 1,
        name: "Fujifilm X100T 16 MP Digital Camera (Silver)",
        price: 520,
        oldPrice: 590,
        tag: "-$20",
        image: "product_1.png",
        category: "accessories",
    },
    {
        id: 2,
        name: "Samsung CF591 Series Curved 27-Inch FHD Monitor",
        price: 610,
        tag: "NEW",
        image: "product_2.png",
        category: "mens",
    },
    {
        id: 3,
        name: "Blue Yeti USB Microphone Blackout Edition",
        price: 120,
        image: "product_3.png",
        category: "womens",
    },
    {
        id: 4,
        name: "DYMO LabelWriter 450 Turbo Thermal Label Printer",
        price: 410,
        tag: "SALE",
        image: "product_4.png",
        category: "mens",
    },
    {
        id: 5,
        name: "Pryma Headphones, Rose Gold & Grey",
        price: 180,
        image: "product_5.png",
        category: "accessories",
    },
    {
        id: 6,
        name: "Pryma Headphones, Rose Gold & Grey",
        price: 180,
        image: "product_6.png",
        category: "accessories",
    },
    {
        id: 7,
        name: "Pryma Headphones, Rose Gold & Grey",
        price: 180,
        image: "product_7.png",
        category: "accessories",
    },

];

const NewArrivals = () => {
    const [filter, setFilter] = useState("all");

    const filteredProducts =
        filter === "all"
            ? products
            : products.filter((p) => p.category === filter);

    return (
        <section className="new-arrivals-section">
            <h2 className="section-title">New Arrivals</h2>
            <div className="underline"></div>

            <div className="filter-buttons">
                <button
                    className={filter === "all" ? "active" : ""}
                    onClick={() => setFilter("all")}
                >
                    ALL
                </button>
                <button
                    className={filter === "womens" ? "active" : ""}
                    onClick={() => setFilter("womens")}
                >
                    WOMEN'S
                </button>
                <button
                    className={filter === "accessories" ? "active" : ""}
                    onClick={() => setFilter("accessories")}
                >
                    ACCESSORIES
                </button>
                <button
                    className={filter === "mens" ? "active" : ""}
                    onClick={() => setFilter("mens")}
                >
                    MEN'S
                </button>
            </div>

            <div className="product-grid">
                {filteredProducts.map((p) => (
                    <div className="product-card" key={p.id}>
                        <div className="img-container">
                            <img src={p.image} alt={p.name} />
                            {p.tag && <span className={`tag ${p.tag.includes("$") ? "red" : p.tag === "NEW" ? "green" : "red"}`}>{p.tag}</span>}
                        </div>
                        <div className="product-info">
                            <h3>{p.name}</h3>
                            <p className="price">
                                <span className="new">${p.price.toFixed(2)}</span>
                                {p.oldPrice && (
                                    <span className="old">${p.oldPrice.toFixed(2)}</span>
                                )}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default NewArrivals;
