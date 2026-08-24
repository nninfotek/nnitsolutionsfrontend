// ===============================================================
// File Name : App.jsx
// Project   : NN-IT Solutions
// Author    : Devara Charunya
// Purpose   : Main Application
// ===============================================================

// ===============================================================
// React
// ===============================================================

import { useEffect } from "react";

// ===============================================================
// AOS Animation
// ===============================================================

import AOS from "aos";
import "aos/dist/aos.css";

// ===============================================================
// Components
// ===============================================================

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

import Services from "./components/Services/Services";

import CoursesSection from "./components/Courses/Courses";
import PlacementSection from "./components/Placement/Placement";

import TestimonialsSection from "./components/Testimonials/Testimonials";

import AboutSection from "./components/About/AboutSection";

import ContactSection from "./components/Contact/Contact";

import Footer from "./components/Footer/Footer";

// ===============================================================
// APP COMPONENT
// ===============================================================

function App() {

    // ===========================================================
    // AOS INITIALIZATION
    // ===========================================================

    useEffect(() => {

        AOS.init({

            duration: 900,

            once: true,

            easing: "ease-out-cubic",

            offset: 80,

            mirror: false,

        });

        // Refresh AOS after all components are rendered
        AOS.refresh();

    }, []);


    // ===========================================================
    // RENDER
    // ===========================================================

    return (

        <>

            {/* =================================================
                    NAVBAR
            ================================================== */}

            <Navbar />


            {/* =================================================
                    HOME
                    Navbar → Home
            ================================================== */}

            <main>

                <Hero />


                {/* =================================================
                        SERVICES
                        Navbar → Services
                ================================================== */}

                <Services />


                {/* =================================================
                        COURSES
                        Navbar → Courses
                ================================================== */}

                <CoursesSection />


                {/* =================================================
                        PLACEMENTS
                        Navbar → Placements
                ================================================== */}

                <PlacementSection />


                {/* =================================================
                        TESTIMONIALS
                        Navbar → Testimonials
                ================================================== */}

                <TestimonialsSection />


                {/* =================================================
                        ABOUT US
                        Navbar → About Us
                ================================================== */}

                <AboutSection />


                {/* =================================================
                        CONTACT US
                        Navbar → Contact Us
                ================================================== */}

                <ContactSection />

            </main>


            {/* =================================================
                    FOOTER
            ================================================== */}

            <Footer />

        </>

    );

}


// ===============================================================
// EXPORT
// ===============================================================

export default App;