// ===============================================================
// File Name : Placement.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Main Placement Section
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import {
    FaUsers
} from "react-icons/fa";

import PlacementStats from "./PlacementStats";
import PlacementPartners from "./PlacementPartners";
import PlacementStudents from "./PlacementStudents";

import "./Placement.css";


// ===============================================================
// MAIN COMPONENT
// ===============================================================

function Placement() {

    return (

        <section
            id="placements"
            className="placement-section"
        >

            {/* =================================================
                    BACKGROUND DECORATION
            ================================================== */}

            <div className="placement-bg-circle placement-bg-left"></div>

            <div className="placement-bg-circle placement-bg-right"></div>


            {/* =================================================
                    MAIN CONTAINER
            ================================================== */}

            <div className="placement-container">


                {/* =================================================
                        SECTION HEADING
                ================================================== */}

                <motion.div
                    className="placement-heading"

                    initial={{
                        opacity: 0,
                        y: 40
                    }}

                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}

                    transition={{
                        duration: 0.8
                    }}

                    viewport={{
                        once: true
                    }}
                >

                    {/* Label */}

                    <div className="placement-label">

                        <FaUsers />

                        <span>
                            PLACEMENTS
                        </span>

                    </div>


                    {/* Main Heading */}

                    <h2>

                        Shaping

                        <span>
                            Careers,
                        </span>

                        Building Futures

                    </h2>


                    {/* Description */}

                    <p>

                        At NN Info Tek Solutions, we don't just train –
                        we transform. Our placement support ensures
                        our students get the right opportunities to
                        launch their careers.

                    </p>

                </motion.div>


                {/* =================================================
                        PLACEMENT STATS
                ================================================== */}

                <PlacementStats />


                {/* =================================================
                        RECRUITING PARTNERS
                ================================================== */}

                <PlacementPartners />


                {/* =================================================
                        STUDENT SUCCESS
                ================================================== */}

                <PlacementStudents />


            </div>

        </section>

    );

}


export default Placement;