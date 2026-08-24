// ===============================================================
// File Name : Footer.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Premium Website Footer
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import {
    FaGraduationCap,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaArrowRight
} from "react-icons/fa";

import {
    footerLinks,
    footerCourses,
    footerContact,
    footerSocials
} from "./FooterData";

import "./Footer.css";


// ===============================================================
// SOCIAL ICON
// ===============================================================

const socialIcons = {

    Facebook: FaFacebookF,

    Instagram: FaInstagram,

    LinkedIn: FaLinkedinIn,

    YouTube: FaYoutube

};


// ===============================================================
// MAIN COMPONENT
// ===============================================================

function Footer() {

    return (

        <footer className="footer-section">


            {/* =================================================
                    CTA SECTION
            ================================================== */}

            <section className="footer-cta">

                <div className="footer-cta-decoration"></div>


                <div className="footer-container footer-cta-container">

                    <motion.div

                        className="footer-cta-content"

                        initial={{
                            opacity: 0,
                            y: 25
                        }}

                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}

                        transition={{
                            duration: 0.7
                        }}

                        viewport={{
                            once: true
                        }}

                    >

                        <div className="footer-cta-icon">

                            <FaGraduationCap />

                        </div>


                        <div className="footer-cta-text">

                            <span>
                                START YOUR JOURNEY
                            </span>

                            <h2>

                                Ready to Transform
                                <strong>
                                    {" "}Your Career?
                                </strong>

                            </h2>

                            <p>

                                Take the first step towards building
                                a successful career with industry-focused
                                training and dedicated career support.

                            </p>

                        </div>


                        <div className="footer-cta-buttons">

                            <a
                                href="#courses"
                                className="footer-btn primary"
                            >

                                Explore Courses

                                <FaArrowRight />

                            </a>


                            <a
                                href="#contact"
                                className="footer-btn secondary"
                            >

                                Contact Us

                            </a>

                        </div>

                    </motion.div>

                </div>

            </section>


            {/* =================================================
                    MAIN DARK FOOTER
            ================================================== */}

            <section className="footer-main">

                <div className="footer-container">


                    {/* =================================================
                            FOOTER GRID
                    ================================================== */}

                    <div className="footer-grid">


                        {/* =================================================
                                COMPANY
                        ================================================== */}

                        <div className="footer-company">

                            <a
                                href="#home"
                                className="footer-logo"
                            >

                                <span className="footer-logo-icon">

                                    <FaGraduationCap />

                                </span>

                                <span>

                                    NN Info Tek

                                    <small>
                                        Solutions
                                    </small>

                                </span>

                            </a>


                            <p className="footer-description">

                                Empowering students with practical
                                technology skills, industry-focused
                                training and career opportunities.

                            </p>


                            {/* Social Media */}

                            <div className="footer-socials">

                                {footerSocials.map((social) => {

                                    const Icon =
                                        socialIcons[social.name];

                                    return (

                                        <a

                                            key={social.name}

                                            href={social.link}

                                            aria-label={social.name}

                                            className="footer-social"

                                        >

                                            <Icon />

                                        </a>

                                    );

                                })}

                            </div>

                        </div>


                        {/* =================================================
                                QUICK LINKS
                        ================================================== */}

                        <div className="footer-column">

                            <h3>
                                Quick Links
                            </h3>

                            <ul>

                                {footerLinks.map((item) => (

                                    <li key={item.name}>

                                        <a href={item.link}>

                                            <FaArrowRight />

                                            {item.name}

                                        </a>

                                    </li>

                                ))}

                            </ul>

                        </div>


                        {/* =================================================
                                COURSES
                        ================================================== */}

                        <div className="footer-column">

                            <h3>
                                Our Courses
                            </h3>

                            <ul>

                                {footerCourses.map((course) => (

                                    <li key={course.name}>

                                        <a href={course.link}>

                                            <FaArrowRight />

                                            {course.name}

                                        </a>

                                    </li>

                                ))}

                            </ul>

                        </div>


                        {/* =================================================
                                CONTACT
                        ================================================== */}

                        <div className="footer-column footer-contact">

                            <h3>
                                Get In Touch
                            </h3>


                            <div className="footer-contact-item">

                                <span>

                                    <FaMapMarkerAlt />

                                </span>

                                <p>

                                    {footerContact.address}

                                </p>

                            </div>


                            <div className="footer-contact-item">

                                <span>

                                    <FaPhoneAlt />

                                </span>

                                <p>

                                    {footerContact.phone}

                                </p>

                            </div>


                            <div className="footer-contact-item">

                                <span>

                                    <FaEnvelope />

                                </span>

                                <p>

                                    {footerContact.email}

                                </p>

                            </div>


                            <div className="footer-contact-item">

                                <span>

                                    <FaClock />

                                </span>

                                <p>

                                    {footerContact.hours}

                                </p>

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                            BOTTOM FOOTER
                    ================================================== */}

                    <div className="footer-bottom">

                        <p>

                            © 2026
                            <strong>
                                {" "}NN Info Tek Solutions
                            </strong>.
                            All Rights Reserved.

                        </p>


                        <span className="footer-tagline">

                            We Build Careers,
                            <strong>
                                {" "}You Build Futures.
                            </strong>

                        </span>


                        <div className="footer-legal">

                            <a href="#privacy">
                                Privacy Policy
                            </a>

                            <span>
                                |
                            </span>

                            <a href="#terms">
                                Terms & Conditions
                            </a>

                        </div>

                    </div>

                </div>

            </section>

        </footer>

    );

}


export default Footer;