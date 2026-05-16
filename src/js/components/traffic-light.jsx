import React, { useState } from "react";

const TrafficLight = () => {
    const [color, setColor] = useState("red");
    const [hasPurple, setHasPurple] = useState(false);

    const cycleColors = () => {
        if (color === "red") {
            setColor("yellow");
        } else if (color === "yellow") {
            setColor("green");
        } else if (color === "green") {
            setColor(hasPurple ? "purple" : "red");
        } else if (color === "purple") {
            setColor("red");
        }
    };

    return (
        <main className="traffic-light-container">
            <section className="traffic-light">
                <div
                    className={`light red ${color === "red" ? "active" : ""}`}
                    onClick={() => setColor("red")}
                ></div>

                <div
                    className={`light yellow ${color === "yellow" ? "active" : ""}`}
                    onClick={() => setColor("yellow")}
                ></div>

                <div
                    className={`light green ${color === "green" ? "active" : ""}`}
                    onClick={() => setColor("green")}
                ></div>

                {hasPurple && (
                    <div
                        className={`light purple ${color === "purple" ? "active" : ""}`}
                        onClick={() => setColor("purple")}
                    ></div>
                )}
            </section>

            <button
                className="action-btn"
                onClick={cycleColors}
            >
                Cambiar color
            </button>

            {!hasPurple && (
                <button
                    className="action-btn"
                    onClick={() => setHasPurple(true)}
                >
                    Añadir púrpura
                </button>
            )}
        </main>
    );
};

export default TrafficLight;