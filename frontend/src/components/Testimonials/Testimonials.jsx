// ===============================================================
// File Name : Testimonials.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Main Testimonials Section
// ===============================================================

import React, { useState } from "react";

import {
    motion
} from "framer-motion";

import {
    FaQuoteRight
} from "react-icons/fa";

import testimonials from "./TestimonialsData";

import TestimonialCard from "./TestimonialCard";

import "./Testimonials.css";


// ===============================================================
// TESTIMONIALS COMPONENT
// ===============================================================

function Testimonials() {

    // ===========================================================
    // SHOW ALL TESTIMONIALS
    // ===========================================================

    const [showAllTestimonials, setShowAllTestimonials] =
        useState(false);


    // ===========================================================
    // DISPLAY TESTIMONIALS
    // ===========================================================

    const visibleTestimonials = showAllTestimonials
        ? testimonials
        : testimonials.slice(0, 3);


    return (

        <section
            id="testimonials"
            className="testimonials-section"
        >

            {/* =================================================
                    BACKGROUND
            ================================================== */}

            <div className="testimonials-bg-shape"></div>


            {/* =================================================
                    CONTAINER
            ================================================== */}

            <div className="testimonials-container">


                {/* =================================================
                        HEADING
                ================================================== */}

                <motion.div

                    className="testimonials-heading"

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

                    <div className="testimonials-label">

                        <FaQuoteRight />

                        <span>
                            TESTIMONIALS
                        </span>

                    </div>


                    <h2>

                        What Our Students

                        <span>
                            {" "}Say
                        </span>

                    </h2>


                    <p>

                        Hear from our students about their learning
                        experience, career journey and success with
                        NN Info Tek Solutions.

                    </p>

                </motion.div>


                {/* =================================================
                        TESTIMONIAL CARDS
                ================================================== */}

                <div className="testimonials-grid">

                    {visibleTestimonials.map((testimonial) => (

                        <TestimonialCard

                            key={testimonial.id}

                            testimonial={testimonial}

                        />

                    ))}

                </div>


                {/* =================================================
                        VIEW MORE BUTTON
                ================================================== */}

                {testimonials.length > 3 && (

                    <div className="testimonials-button-wrapper">

                        <button

                            className="testimonials-view-button"

                            onClick={() =>
                                setShowAllTestimonials(
                                    !showAllTestimonials
                                )
                            }

                        >

                            {showAllTestimonials
                                ? "Show Less"
                                : "View More Testimonials"
                            }


                            <span>

                                {showAllTestimonials
                                    ? "↑"
                                    : "→"
                                }

                            </span>

                        </button>

                    </div>

                )}

            </div>

        </section>

    );

}


export default Testimonials;