// ===============================================================
// File Name : PlacementStats.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Placement Statistics
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import { placementStats } from "./PlacementData";


// ===============================================================
// COMPONENT
// ===============================================================

function PlacementStats() {

    return (

        <div className="placement-stats">

            {placementStats.map((stat) => {

                const Icon = stat.icon;

                return (

                    <motion.div

                        key={stat.id}

                        className="placement-stat"

                        whileHover={{
                            y: -5
                        }}

                    >

                        {/* Icon */}

                        <div className="placement-stat-icon">

                            <Icon />

                        </div>


                        {/* Value */}

                        <h3>

                            {stat.value}

                        </h3>


                        {/* Main Label */}

                        <strong>

                            {stat.label}

                        </strong>


                        {/* Sub Label */}

                        <span>

                            {stat.subLabel}

                        </span>

                    </motion.div>

                );

            })}

        </div>

    );

}


export default PlacementStats;