// ===============================================================
// File Name : CoursesData.js
// Project   : NN Info Tek Solutions
// Purpose   : Courses data for the Courses section
// ===============================================================

import {
    FaCode,
    FaJava,
    FaPython,
    FaBrain,
    FaAngular,
    FaReact,
    FaNodeJs,
    FaVial,
    FaRobot,
    FaDatabase
} from "react-icons/fa";

// ===============================================================
// COURSE CATEGORIES
// ===============================================================

export const courseCategories = [
    "All Courses",
    "Programming",
    "Web Development",
    "AI & Data",
    "Testing",
    "SAP"
];


// ===============================================================
// COURSES
// ===============================================================

export const courses = [

    // ===========================================================
    // 1. FULL STACK DEVELOPMENT
    // ===========================================================

    {
        id: 1,

        title: "Full Stack Development",

        description:
            "Learn front-end and back-end development to build complete web applications.",

        duration: "6 Months",

        level: "Beginner to Advanced",

        category: "Web Development",

        icon: FaCode
    },


    // ===========================================================
    // 2. JAVA DEVELOPMENT
    // ===========================================================

    {
        id: 2,

        title: "Java Development",

        description:
            "Master Java programming and build robust, scalable and enterprise-level applications.",

        duration: "4 Months",

        level: "Beginner to Advanced",

        category: "Programming",

        icon: FaJava
    },


    // ===========================================================
    // 3. PYTHON DEVELOPMENT
    // ===========================================================

    {
        id: 3,

        title: "Python Development",

        description:
            "Learn Python programming and develop powerful applications using modern frameworks and tools.",

        duration: "4 Months",

        level: "Beginner to Advanced",

        category: "Programming",

        icon: FaPython
    },


    // ===========================================================
    // 4. AI DEVELOPMENT
    // ===========================================================

    {
        id: 4,

        title: "AI Development",

        description:
            "Learn artificial intelligence concepts and build intelligent applications using modern AI technologies.",

        duration: "4 Months",

        level: "Intermediate to Advanced",

        category: "AI & Data",

        icon: FaBrain
    },


    // ===========================================================
    // 5. ANGULAR DEVELOPMENT
    // ===========================================================

    {
        id: 5,

        title: "Angular Development",

        description:
            "Build dynamic and scalable web applications using Angular and modern front-end technologies.",

        duration: "3 Months",

        level: "Intermediate",

        category: "Web Development",

        icon: FaAngular
    },


    // ===========================================================
    // 6. REACT DEVELOPMENT
    // ===========================================================

    {
        id: 6,

        title: "React Development",

        description:
            "Build modern, interactive and responsive user interfaces using React.",

        duration: "3 Months",

        level: "Intermediate",

        category: "Web Development",

        icon: FaReact
    },


    // ===========================================================
    // 7. NODE.JS DEVELOPMENT
    // ===========================================================

    {
        id: 7,

        title: "Node.js Development",

        description:
            "Develop scalable server-side applications and REST APIs using Node.js.",

        duration: "3 Months",

        level: "Intermediate",

        category: "Web Development",

        icon: FaNodeJs
    },


    // ===========================================================
    // 8. MANUAL TESTING
    // ===========================================================

    {
        id: 8,

        title: "Manual Testing",

        description:
            "Learn software testing methodologies, test cases, defect management and QA processes.",

        duration: "2 Months",

        level: "Beginner",

        category: "Testing",

        icon: FaVial
    },


    // ===========================================================
    // 9. AUTOMATION TESTING
    // ===========================================================

    {
        id: 9,

        title: "Automation Testing",

        description:
            "Learn automated software testing tools and frameworks to improve testing efficiency.",

        duration: "3 Months",

        level: "Intermediate",

        category: "Testing",

        icon: FaRobot
    },


    // ===========================================================
    // 10. SAP – ALL MODULES
    // ===========================================================

    {
        id: 10,

        title: "SAP – All Modules",

        description:
            "Explore SAP modules and learn enterprise resource planning concepts for modern businesses.",

        duration: "4 Months",

        level: "Beginner to Advanced",

        category: "SAP",

        icon: FaDatabase
    }

];