// ===============================================================
// File Name : AboutImage.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Displays About section image
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import aboutImage from "../../assets/images/about/about-team.jpg";

import "./About.css";


// ===============================================================
// ABOUT IMAGE COMPONENT
// ===============================================================

function AboutImage() {

    return (

        <motion.div

            className="about-image-wrapper"

            initial={{
                opacity: 0,
                x: -50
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

            {/* =================================================
                    MAIN IMAGE
            ================================================== */}

            <div className="about-image-box">

                <img

                    src={aboutImage}

                    alt="NN Info Tek Solutions Team"

                    className="about-image"

                />

            </div>


            {/* =================================================
                    FLOATING EXPERIENCE CARD
            ================================================== */}

            <motion.div

                className="about-image-badge"

                animate={{
                    y: [0, -8, 0]
                }}

                transition={{
                    duration: 3,
                    repeat: Infinity
                }}

            >

                <strong>
                    95%
                </strong>

                <span>
                    Placement Success
                </span>

            </motion.div>

        </motion.div>

    );

}


export default AboutImage;