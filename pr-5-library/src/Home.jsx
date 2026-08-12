import React, { useEffect, useState } from "react";
import "./home.css";

const CounterCard = ({ title, target }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let current = 0;

        const step = Math.ceil(target / 50);

        const timer = setInterval(() => {
            current += step;

            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            setCount(current);
        }, 20);

        return () => clearInterval(timer);
    }, [target]);

    return (
        <div className="card counter-card text-center p-4 shadow">
            <h5>{title}</h5>
            <h2>{count}</h2>
        </div>
    );
};

const Home = ({ list = [] }) => {
    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Dashboard</h2>

            <div className="row g-4">
                <div className="col-md-4">
                    <CounterCard title="Total Books" target={list.length} />
                </div>

                <div className="col-md-4">
                    <CounterCard title="Available Books" target={list.length} />
                </div>

                <div className="col-md-4">
                    <CounterCard title="Users" target={200} />
                </div>
            </div>
        </div>
    );
};

export default Home;