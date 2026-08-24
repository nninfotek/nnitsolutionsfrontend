// ===============================================================
// File Name : NavbarData.js
// Project   : NN Info Tech Solutions
// Purpose   : Navigation and Services menu data
// ===============================================================

import {
    FaGraduationCap,
    FaLaptopCode,
    FaChartLine,
    FaUsers
} from "react-icons/fa";


// ===============================================================
// MAIN NAVIGATION LINKS
// ===============================================================

export const navLinks = [

    {
        id: 1,
        name: "Home",
        path: "#home"
    },

    {
        id: 2,
        name: "Services",
        path: "#services",
        hasDropdown: true
    },

    {
        id: 3,
        name: "Courses",
        path: "#courses"
    },

    {
        id: 4,
        name: "Placements",
        path: "#placements"
    },

    {
        id: 5,
        name: "Testimonials",
        path: "#testimonials"
    },

    {
        id: 6,
        name: "About Us",
        path: "#about"
    },

    {
        id: 7,
        name: "Contact Us",
        path: "#contact"
    }

];


// ===============================================================
// SERVICES DROPDOWN DATA
// ===============================================================

export const serviceMenu = [

    {
        id: 1,

        title: "Software Training & Placements",

        shortTitle: "Training & Placements",

        description:
            "Industry-focused training, real-time projects and placement assistance.",

        icon: FaGraduationCap,

        path: "#training-placements"
    },

    {
        id: 2,

        title: "Software Solutions",

        shortTitle: "Software Solutions",

        description:
            "Custom software, web, mobile and enterprise application development.",

        icon: FaLaptopCode,

        path: "#software-solutions"
    },

    {
        id: 3,

        title: "IT Consulting",

        shortTitle: "IT Consulting",

        description:
            "Technology strategy, digital transformation and business solutions.",

        icon: FaChartLine,

        path: "#it-consulting"
    },

    {
        id: 4,

        title: "IT Staffing & Recruitment",

        shortTitle: "IT Staffing",

        description:
            "Reliable staffing and recruitment solutions for skilled professionals.",

        icon: FaUsers,

        path: "#it-staffing"
    }

];