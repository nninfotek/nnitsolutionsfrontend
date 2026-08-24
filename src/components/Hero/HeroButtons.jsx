import React from "react";
import { FaArrowRight, FaBookOpen } from "react-icons/fa";

const HeroButtons = () => {
    return (
        <div className="hero-buttons">

            {/* Primary CTA */}
            <a
                href="#services"
                className="hero-primary-btn"
            >
                <span>Explore Our Services</span>
                <FaArrowRight />
            </a>

            {/* Secondary CTA */}
            <a
                href="#courses"
                className="hero-secondary-btn"
            >
                <FaBookOpen />
                <span>Explore Courses</span>
            </a>

        </div>
    );
};

export default HeroButtons;