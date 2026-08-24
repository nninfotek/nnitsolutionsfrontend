// ===============================================================
// File Name : TestimonialCard.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Individual Testimonial Card
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import {
    FaStar,
    FaQuoteLeft
} from "react-icons/fa";


// ===============================================================
// COMPONENT
// ===============================================================

function TestimonialCard({ testimonial }) {

    return (

        <motion.div

            className="testimonial-card"

            whileHover={{
                y: -8
            }}

            transition={{
                duration: 0.3
            }}

        >

            {/* =================================================
                    QUOTE ICON
            ================================================== */}

            <div className="testimonial-quote">

                <FaQuoteLeft />

            </div>


            {/* =================================================
                    MESSAGE
            ================================================== */}

            <p className="testimonial-message">

                "{testimonial.message}"

            </p>


            {/* =================================================
                    RATING
            ================================================== */}

            <div className="testimonial-rating">

                {[1, 2, 3, 4, 5].map((star) => (

                    <FaStar key={star} />

                ))}

            </div>


            {/* =================================================
                    STUDENT INFORMATION
            ================================================== */}

            <div className="testimonial-user">

                <img

                    src={testimonial.image}

                    alt={testimonial.name}

                    className="testimonial-image"

                />


                <div className="testimonial-user-info">

                    <h4>

                        {testimonial.name}

                    </h4>

                    <p>

                        {testimonial.role}

                    </p>

                    <span>

                        {testimonial.company}

                    </span>

                </div>

            </div>


            {/* =================================================
                    PACKAGE
            ================================================== */}

            <div className="testimonial-package">

                {testimonial.package}

            </div>

        </motion.div>

    );

}


export default TestimonialCard;