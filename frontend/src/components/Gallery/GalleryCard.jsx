// ===============================================================
// File Name : GalleryCard.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Gallery Image Card
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import {

    FaSearchPlus

} from "react-icons/fa";


// ===============================================================
// COMPONENT
// ===============================================================

function GalleryCard({

    item,

    onClick

}) {

    return (

        <motion.div

            className="gallery-card"

            whileHover={{

                y: -8

            }}

            transition={{

                duration: 0.3

            }}

            onClick={() => onClick(item.image)}

        >

            {/* =================================================
                    IMAGE
            ================================================== */}

            <img

                src={item.image}

                alt={item.title}

                className="gallery-image"

            />


            {/* =================================================
                    OVERLAY
            ================================================== */}

            <div className="gallery-overlay">


                {/* Search Icon */}

                <div className="gallery-icon">

                    <FaSearchPlus />

                </div>


                {/* Image Title */}

                <h3>

                    {item.title}

                </h3>


                {/* Category */}

                <span>

                    {item.category}

                </span>

            </div>

        </motion.div>

    );

}

export default GalleryCard;