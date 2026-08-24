// ===============================================================
// File Name : AboutSection.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Main About section
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import AboutImage from "./AboutImage";

import AboutFeatures from "./AboutFeatures";

import AboutStats from "./AboutStats";

import "./About.css";


// ===============================================================
// ABOUT SECTION COMPONENT
// ===============================================================

function AboutSection() {

    return (

        <section

            id="about"

            className="about-section"

        >

            {/* =================================================
                    BACKGROUND IMAGE
            ================================================== */}

            <div className="about-background" />


            {/* =================================================
                    BACKGROUND OVERLAY
            ================================================== */}

            <div className="about-overlay" />


            {/* =================================================
                    MAIN CONTENT
            ================================================== */}

            <div className="about-container">


                {/* =================================================
                        SECTION HEADER
                ================================================== */}

                <motion.div

                    className="about-header"

                    initial={{
                        opacity: 0,
                        y: 30
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}

                    transition={{
                        duration: 0.7
                    }}

                    viewport={{
                        once: true
                    }}

                >

                    <span className="about-label">

                        ABOUT US

                    </span>


                    <h2>

                        Why Choose

                        <span>
                            {" "}NN Info Tek Solutions?
                        </span>

                    </h2>


                    <p>

                        We are committed to providing industry-focused
                        software training with real-time projects,
                        experienced mentors, interview preparation,
                        and placement assistance to help students
                        build successful careers in the IT industry.

                    </p>

                </motion.div>


                {/* =================================================
                        MAIN ABOUT CONTENT
                ================================================== */}

                <div className="about-content">


                    {/* =================================================
                            LEFT — IMAGE
                    ================================================== */}

                    <AboutImage />


                    {/* =================================================
                            RIGHT — CONTENT
                    ================================================== */}

                    <motion.div

                        className="about-info"

                        initial={{
                            opacity: 0,
                            x: 50
                        }}

                        whileInView={{
                            opacity: 1,
                            x: 0
                        }}

                        transition={{
                            duration: 0.8
                        }}

                        viewport={{
                            once: true
                        }}

                    >

                        <span className="about-small-title">

                            BUILD YOUR FUTURE

                        </span>


                        <h3>

                            Learn Today.

                            <span>
                                Grow Tomorrow.
                            </span>

                        </h3>


                        <p>

                            Our mission is to bridge the gap between
                            academic learning and real-world industry
                            expectations. Through practical training,
                            live projects, expert mentorship and career
                            guidance, we prepare students for successful
                            careers in the software industry.

                        </p>


                        {/* =========================================
                                FEATURE CARDS
                        ========================================== */}

                        <AboutFeatures />

                    </motion.div>

                </div>


                {/* =================================================
                        ABOUT STATISTICS
                ================================================== */}

                <AboutStats />

            </div>

        </section>

    );

}


export default AboutSection;