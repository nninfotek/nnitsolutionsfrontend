// ===============================================================
// File Name : AboutFeatures.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Displays About section feature cards
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import { aboutFeatures } from "./AboutData";

import "./About.css";


// ===============================================================
// ABOUT FEATURES COMPONENT
// ===============================================================

function AboutFeatures() {

    return (

        <div className="about-features">

            {aboutFeatures.map((item) => {

                const Icon = item.icon;

                return (

                    <motion.div

                        key={item.id}

                        className="about-feature-card"

                        whileHover={{
                            y: -8
                        }}

                        transition={{
                            duration: 0.25
                        }}

                    >

                        {/* =========================================
                                FEATURE ICON
                        ========================================== */}

                        <div className="about-feature-icon">

                            <Icon />

                        </div>


                        {/* =========================================
                                FEATURE CONTENT
                        ========================================== */}

                        <div className="about-feature-content">

                            <h4>
                                {item.title}
                            </h4>

                            <p>
                                {item.description}
                            </p>

                        </div>

                    </motion.div>

                );

            })}

        </div>

    );

}


export default AboutFeatures;