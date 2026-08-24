// ===============================================================
// File Name : Navbar.jsx
// Project   : NN-IT Solutions
// Purpose   : Professional responsive navigation bar
// ===============================================================

import React, { useState } from "react";

import {
    FaPhoneAlt,
    FaBars,
    FaTimes,
    FaChevronDown,
    FaArrowRight
} from "react-icons/fa";

import {
    navLinks,
    serviceMenu
} from "./NavbarData";

import logo from "../../assets/logos/logo.png";

import "./Navbar.css";
import "./NavbarResponsive.css";


// ===============================================================
// NAVBAR COMPONENT
// ===============================================================

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const [servicesOpen, setServicesOpen] = useState(false);


    // ===========================================================
    // CLOSE MOBILE MENU
    // ===========================================================

    const closeMobileMenu = () => {

        setMenuOpen(false);
        setServicesOpen(false);

    };


    // ===========================================================
    // SERVICE CLICK
    // ===========================================================

    const handleServiceClick = () => {

        setServicesOpen(false);
        setMenuOpen(false);

    };


    return (

        <header className="navbar">


            {/* =================================================
                    NAVBAR CONTAINER
            ================================================== */}

            <div className="navbar-container">


                {/* =================================================
                        LOGO
                ================================================== */}

                <a
                    href="#home"
                    className="navbar-logo"
                    onClick={closeMobileMenu}
                >

                    <img
                        src={logo}
                        alt="NN Info Tek Solutions"
                        className="navbar-logo-image"
                    />

                    <div className="navbar-brand-name">
                        NN Info Tek Solutions
                    </div>

                </a>


                {/* =================================================
                        DESKTOP NAVIGATION
                ================================================== */}

                <nav className="navbar-menu">


                    {navLinks.map((item) => (


                        <div
                            key={item.id}
                            className={`navbar-item ${
                                item.hasDropdown
                                    ? "navbar-services-item"
                                    : ""
                            }`}
                        >


                            {/* =================================================
                                    SERVICES
                            ================================================== */}

                            {item.hasDropdown ? (

                                <>

                                    <a
                                        href={item.path}
                                        className="navbar-link navbar-services-link"
                                    >

                                        <span>
                                            {item.name}
                                        </span>

                                        <FaChevronDown
                                            className="services-arrow"
                                        />

                                    </a>


                                    {/* =================================================
                                            SERVICES MEGA DROPDOWN
                                    ================================================== */}

                                    <div className="services-dropdown">


                                        <div className="services-dropdown-inner">


                                            {/* HEADER */}

                                            <div className="services-dropdown-header">

                                                <span className="services-dropdown-label">
                                                    WHAT WE OFFER
                                                </span>

                                                <h3>
                                                    Our Services
                                                </h3>

                                                <p>
                                                    Professional technology,
                                                    training and staffing
                                                    solutions for businesses
                                                    and individuals.
                                                </p>

                                            </div>


                                            {/* SERVICE CARDS */}

                                            <div className="services-dropdown-grid">


                                                {serviceMenu.map((service) => {

                                                    const Icon = service.icon;


                                                    return (

                                                        <a
                                                            key={service.id}
                                                            href={service.path}
                                                            className="service-dropdown-card"
                                                            onClick={handleServiceClick}
                                                        >


                                                            {/* ICON */}

                                                            <div className="service-dropdown-icon">

                                                                <Icon />

                                                            </div>


                                                            {/* CONTENT */}

                                                            <div className="service-dropdown-content">

                                                                <h4>
                                                                    {service.title}
                                                                </h4>

                                                                <p>
                                                                    {service.description}
                                                                </p>

                                                            </div>


                                                            {/* ARROW */}

                                                            <div className="service-dropdown-arrow">

                                                                <FaArrowRight />

                                                            </div>


                                                        </a>

                                                    );

                                                })}

                                            </div>


                                            {/* BOTTOM */}

                                            <div className="services-dropdown-footer">

                                                <span>
                                                    Explore our complete range
                                                    of professional services
                                                </span>

                                                <a href="#services">

                                                    View All Services

                                                    <FaArrowRight />

                                                </a>

                                            </div>


                                        </div>

                                    </div>

                                </>

                            ) : (


                                /* =================================================
                                        NORMAL NAVIGATION LINK
                                ================================================== */

                                <a
                                    href={item.path}
                                    className="navbar-link"
                                >
                                    {item.name}
                                </a>

                            )}

                        </div>

                    ))}

                </nav>


                {/* =================================================
                        CALL BUTTON
                ================================================== */}

                <a
                    href="tel:8374837527"
                    className="navbar-call"
                >

                    <FaPhoneAlt />

                    <span>
                        8374837527
                    </span>

                </a>


                {/* =================================================
                        MOBILE MENU BUTTON
                ================================================== */}

                <button
                    type="button"
                    className="navbar-mobile-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >

                    {menuOpen
                        ? <FaTimes />
                        : <FaBars />
                    }

                </button>


            </div>


            {/* =================================================
                    MOBILE NAVIGATION
            ================================================== */}

            {menuOpen && (

                <nav className="navbar-mobile-menu">


                    {navLinks.map((item) => (

                        <React.Fragment key={item.id}>


                            {/* =================================================
                                    NORMAL MOBILE LINK
                            ================================================== */}

                            {!item.hasDropdown ? (

                                <a
                                    href={item.path}
                                    onClick={closeMobileMenu}
                                >

                                    {item.name}

                                </a>

                            ) : (


                                /* =================================================
                                        MOBILE SERVICES
                                ================================================== */

                                <div className="mobile-services">


                                    <button
                                        type="button"
                                        className="mobile-services-button"
                                        onClick={() =>
                                            setServicesOpen(!servicesOpen)
                                        }
                                    >

                                        <span>
                                            Services
                                        </span>

                                        <FaChevronDown
                                            className={
                                                servicesOpen
                                                    ? "mobile-services-arrow open"
                                                    : "mobile-services-arrow"
                                            }
                                        />

                                    </button>


                                    {servicesOpen && (

                                        <div className="mobile-services-dropdown">


                                            {serviceMenu.map((service) => {

                                                const Icon = service.icon;


                                                return (

                                                    <a
                                                        key={service.id}
                                                        href={service.path}
                                                        onClick={handleServiceClick}
                                                        className="mobile-service-link"
                                                    >

                                                        <div className="mobile-service-icon">

                                                            <Icon />

                                                        </div>

                                                        <div>

                                                            <strong>
                                                                {service.title}
                                                            </strong>

                                                            <small>
                                                                {service.description}
                                                            </small>

                                                        </div>

                                                    </a>

                                                );

                                            })}


                                        </div>

                                    )}

                                </div>

                            )}

                        </React.Fragment>

                    ))}


                    {/* =================================================
                            MOBILE CALL
                    ================================================== */}

                    <a
                        href="tel:8374837527"
                        onClick={closeMobileMenu}
                        className="mobile-call-link"
                    >

                        <FaPhoneAlt />

                        <span>
                            Call: 8374837527
                        </span>

                    </a>


                </nav>

            )}

        </header>

    );

}


// ===============================================================
// EXPORT
// ===============================================================

export default Navbar;