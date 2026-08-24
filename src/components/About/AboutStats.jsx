// ===============================================================
// File Name : AboutStats.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Displays About section statistics
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import {
    
    FaUserGraduate,
    FaBriefcase,
    FaBuilding,
    FaChartLine
} from "react-icons/fa";

import { aboutStats } from "./AboutData";

import "./About.css";


// ===============================================================
// ICON MAPPING
// ===============================================================

const statIcons = [



    FaUserGraduate,

    FaBriefcase,

    FaBuilding,

    FaChartLine

];


// ===============================================================
// ABOUT STATS COMPONENT
// ===============================================================

function AboutStats() {

    return (

        <div className="about-stats">

            {aboutStats.map((stat, index) => {

                const Icon = statIcons[index];

                return (

                    <motion.div

                        key={stat.id}

                        className="about-stat-card"

                        initial={{
                            opacity: 0,
                            y: 25
                        }}

                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.5,
                            delay: index * 0.08
                        }}

                        viewport={{
                            once: true
                        }}

                    >

                        <div className="about-stat-icon">

                            <Icon />

                        </div>


                        <strong>
                            {stat.value}
                        </strong>


                        <h4>
                            {stat.label}
                        </h4>


                        <p>
                            {stat.description}
                        </p>

                    </motion.div>

                );

            })}

        </div>

    );

}


export default AboutStats;