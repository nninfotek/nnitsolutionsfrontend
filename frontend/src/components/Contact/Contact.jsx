// ===============================================================
// File Name : Contact.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Premium Contact Section
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import {
    FaEnvelope
} from "react-icons/fa";

import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import ContactMap from "./ContactMap";
import ContactFeatures from "./ContactFeatures";

import "./Contact.css";

import contactBackground
    from "../../assets/images/contact/contact-background.png";


// ===============================================================
// MAIN COMPONENT
// ===============================================================

function Contact() {

    return (

        <section
            id="contact"
            className="contact-section"

            style={{
                backgroundImage: `url(${contactBackground})`
            }}
        >

            {/* =================================================
                    MAIN CONTAINER
            ================================================== */}

            <div className="contact-container">


                {/* =================================================
                        TOP CONTENT
                ================================================== */}

                <div className="contact-top">


                    {/* =================================================
                            LEFT SIDE
                    ================================================== */}

                    <div className="contact-left">


                        {/* -----------------------------------------
                                LABEL
                        ------------------------------------------ */}

                        <motion.div

                            className="contact-label"

                            initial={{
                                opacity: 0,
                                y: 20
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                duration: 0.5
                            }}

                            viewport={{
                                once: true
                            }}
                        >

                            <FaEnvelope />

                            <span>
                                CONTACT US
                            </span>

                        </motion.div>


                        {/* -----------------------------------------
                                HEADING
                        ------------------------------------------ */}

                        <motion.h2

                            initial={{
                                opacity: 0,
                                y: 25
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                duration: 0.6
                            }}

                            viewport={{
                                once: true
                            }}
                        >

                            Let's Connect &

                            <br />

                            Build

                            <span>
                                {" "}Your Future
                            </span>

                            {" "}Together

                        </motion.h2>


                        {/* -----------------------------------------
                                DESCRIPTION
                        ------------------------------------------ */}

                        <motion.p

                            className="contact-description"

                            initial={{
                                opacity: 0,
                                y: 20
                            }}

                            whileInView={{
                                opacity: 1,
                                y: 0
                            }}

                            transition={{
                                duration: 0.6,
                                delay: 0.1
                            }}

                            viewport={{
                                once: true
                            }}
                        >

                            Have questions or need guidance?
                            We're here to help you take the next
                            step towards your dream career.

                        </motion.p>


                        {/* -----------------------------------------
                                CONTACT INFORMATION
                        ------------------------------------------ */}

                        <ContactInfo />

                    </div>


                    {/* =================================================
                            RIGHT SIDE FORM
                    ================================================== */}

                    <ContactForm />

                </div>


                {/* =================================================
                        MAP
                ================================================== */}

                <ContactMap />


                {/* =================================================
                        FEATURES
                ================================================== */}

                <ContactFeatures />


            </div>

        </section>

    );

}


// ===============================================================
// EXPORT
// ===============================================================

export default Contact;