// ===============================================================
// File Name : PlacementPartners.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Placement Recruiting Partners
// ===============================================================

import React, { useState } from "react";

import { motion } from "framer-motion";

import { placementPartners } from "./PlacementData";


// ===============================================================
// COMPONENT
// ===============================================================

function PlacementPartners() {

    const [showAllPartners, setShowAllPartners] =
        useState(false);


    // ===========================================================
    // SHOW FIRST 6 / ALL PARTNERS
    // ===========================================================

    const visiblePartners = showAllPartners
        ? placementPartners
        : placementPartners.slice(0, 6);


    return (

        <div className="placement-partners-section">


            {/* =================================================
                    HEADING
            ================================================== */}

            <div className="placement-sub-heading">

                <span></span>

                <h3>
                    Our Top Recruiting Partners
                </h3>

                <span></span>

            </div>


            {/* =================================================
                    PARTNERS
            ================================================== */}

            <div className="placement-partners">

                {visiblePartners.map((partner) => (

                    <motion.div

                        key={partner.id}

                        className="placement-partner"

                        initial={{
                            opacity: 0,
                            y: 15
                        }}

                        animate={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.4
                        }}

                        whileHover={{
                            y: -5,
                            scale: 1.03
                        }}

                    >

                        {partner.image ? (

                            <img
                                src={partner.image}
                                alt={partner.name}
                            />

                        ) : (

                            <div className="partner-placeholder">

                                {partner.name}

                            </div>

                        )}

                    </motion.div>

                ))}

            </div>


            {/* =================================================
                    VIEW ALL BUTTON
            ================================================== */}

            <button

                className="placement-outline-button"

                onClick={() =>
                    setShowAllPartners(!showAllPartners)
                }

            >

                {showAllPartners
                    ? "Show Less"
                    : "View All Partners"
                }

                <span>

                    {showAllPartners
                        ? "↑"
                        : "→"
                    }

                </span>

            </button>


        </div>

    );

}


export default PlacementPartners;