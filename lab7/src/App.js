import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import GoodsCard from "./components/GoodsCard";
import "./App.css";

const goodsList = [
    {
        id: 1,
        title: "Механічна клавіатура",
        price: 2450,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Бездротова миша",
        price: 1390,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Студійні навушники",
        price: 3200,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Монітор 27 дюймів",
        price: 8900,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "USB-C хаб",
        price: 950,
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Веб-камера Full HD",
        price: 1750,
        image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=600&q=80"
    }
];

function App() {
    return (
        <div className="app-container">
            <Header />
            <Content />

            <section className="task-section">
                <h2>Завдання 2. Галерея товарів (GoodsCard)</h2>
                <div className="goods-grid">
                    {goodsList.map((item) => (
                        <GoodsCard
                            key={item.id}
                            image={item.image}
                            title={item.title}
                            price={item.price}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}

export default App;