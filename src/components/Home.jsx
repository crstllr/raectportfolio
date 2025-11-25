import React from "react";
import "../components-styles/Home.css"
function Home() {
    return (
        <div className="home">
            <div className="home-card">
                <p>Hi! There</p>

                <p className="p-name">
                    I'm <span className="span-name">Crystller B. Ortiz</span>
                </p>

                <p class = "intro">This is my portfolio</p>
            </div>
        </div>
    );
}

export default Home;
