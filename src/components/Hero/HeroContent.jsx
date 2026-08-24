import React from "react";
import { heroData } from "./HeroData";

const HeroContent = () => {
    return (
        <div className="hero-content">

            <div className="hero-eyebrow">
                {heroData.eyebrow}
            </div>

            <h1 className="hero-title">

                <p className="hero-title-navy">
                    NNIT 
                    <span className="hero-title-blue">
                        SOLUTIONS
                    </span>
                </p>

                

            </h1>

            <div className="hero-title-line"></div>

            <h2 className="hero-subtitle">

                <span>
                    BUILDING CAREERS. BUILDING SOLUTIONS.
                </span>

                {/* <strong>
                    BUILDING SOLUTIONS.
                </strong> */}

            </h2>

            <p className="hero-description">
                {heroData.description}
            </p>

        </div>
    );
};

export default HeroContent;