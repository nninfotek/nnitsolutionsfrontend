// ===============================================================
// File Name : Gallery.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Premium Gallery Section
// ===============================================================

import React, { useState } from "react";

import { motion } from "framer-motion";

import { FaImages, FaTimes } from "react-icons/fa";

import GalleryCard from "./GalleryCard";

import { galleryImages } from "./GalleryData";

import "./Gallery.css";



// ===============================================================
// COMPONENT
// ===============================================================

function Gallery() {

    // ===========================================================
    // View More State
    // ===========================================================

    const [showAll, setShowAll] = useState(false);

    // ===========================================================
    // Selected Image
    // ===========================================================

    const [selectedImage, setSelectedImage] = useState(null);

    // ===========================================================
    // Images To Display
    // ===========================================================

    const displayedImages = showAll

        ? galleryImages

        : galleryImages.slice(0, 4);


    return (

        <section

            id="gallery"

            className="gallery-section"

        >

            {/* ===================================================
                    Background Overlay
            ==================================================== */}

            <div className="gallery-overlay-bg"></div>


            {/* ===================================================
                    Main Container
            ==================================================== */}

            <div className="gallery-container">


                {/* ===================================================
                        Heading
                ==================================================== */}

                <motion.div

                    className="gallery-heading"

                    initial={{

                        opacity:0,

                        y:40

                    }}

                    whileInView={{

                        opacity:1,

                        y:0

                    }}

                    transition={{

                        duration:0.8

                    }}

                    viewport={{

                        once:true

                    }}

                >

                    <div className="gallery-label">

                        <FaImages />

                        <span>

                            GALLERY

                        </span>

                    </div>


                    <h2>

                        Explore Our

                        <span>

                            {" "}Gallery

                        </span>

                    </h2>


                    <p>

                        Take a glimpse into our classrooms,

                        practical sessions, live projects,

                        placements and memorable events.

                    </p>

                </motion.div>


                {/* ===================================================
                        Gallery Grid
                ==================================================== */}

                <div className="gallery-grid">

                    {

                        displayedImages.map((item)=>(

                            <GalleryCard

                                key={item.id}

                                item={item}

                                onClick={setSelectedImage}

                            />

                        ))

                    }

                </div>


                {/* ===================================================
                        View More Button
                ==================================================== */}

                {

                    galleryImages.length > 4 && (

                        <div className="gallery-button-wrapper">

                            <button

                                className="gallery-button"

                                onClick={()=>

                                    setShowAll(!showAll)

                                }

                            >

                                {

                                    showAll

                                    ? "Show Less"

                                    : "View More"

                                }

                                <span>

                                    {

                                        showAll

                                        ? "↑"

                                        : "→"

                                    }

                                </span>

                            </button>

                        </div>

                    )

                }


            </div>


            {/* ===================================================
                    Lightbox
            ==================================================== */}

            {

                selectedImage && (

                    <div

                        className="gallery-lightbox"

                        onClick={()=>

                            setSelectedImage(null)

                        }

                    >

                        <button

                            className="gallery-close"

                        >

                            <FaTimes />

                        </button>


                        <img

                            src={selectedImage}

                            alt="Gallery"

                        />

                    </div>

                )

            }

        </section>

    );

}

export default Gallery;