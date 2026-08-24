// ===============================================================
// File Name : PlacementData.js
// Project   : NN Info Tek Solutions
// Purpose   : Placement Section Data
// ===============================================================

import {
    FaUsers,
    FaChartLine,
    FaBriefcase,
    FaRupeeSign
} from "react-icons/fa";


// ===============================================================
// COMPANY LOGO IMPORTS
// ===============================================================

import accenture from "../../assets/images/placement/accenture.png";
import capgemini from "../../assets/images/placement/capgemini.png";
import cognizant from "../../assets/images/placement/cognizant.png";
import infosys from "../../assets/images/placement/infosys.png";
import tcs from "../../assets/images/placement/tcs.png";
import wipro from "../../assets/images/placement/wipro.png";


// ===============================================================
// STUDENT IMAGE IMPORTS
// ===============================================================

import student1 from "../../assets/images/placement/student-1.png";
import student2 from "../../assets/images/placement/student-2.png";
import student3 from "../../assets/images/placement/student-3.jpg";


// ===============================================================
// PLACEMENT STATISTICS
// ===============================================================

export const placementStats = [

    {
        id: 1,
        icon: FaUsers,
        value: "18+",
        label: "Students Placed",
        subLabel: "in Top Companies"
    },

    {
        id: 2,
        icon: FaChartLine,
        value: "95%",
        label: "Placement",
        subLabel: "Success Rate"
    },

    {
        id: 3,
        icon: FaBriefcase,
        value: "100+",
        label: "Recruiting",
        subLabel: "Partners"
    },

    {
        id: 4,
        icon: FaRupeeSign,
        value: "4.5 LPA",
        label: "Average",
        subLabel: "Package Offered"
    }

];


// ===============================================================
// RECRUITING PARTNERS
// ===============================================================

export const placementPartners = [

    {
        id: 1,
        name: "TCS",
        image: tcs
    },

    {
        id: 2,
        name: "Infosys",
        image: infosys
    },

    {
        id: 3,
        name: "Wipro",
        image: wipro
    },

    {
        id: 4,
        name: "Cognizant",
        image: cognizant
    },

    {
        id: 5,
        name: "Capgemini",
        image: capgemini
    },

    {
        id: 6,
        name: "Accenture",
        image: accenture
    },

    {
        id: 7,
        name: "LTI",
        image: null
    },

    {
        id: 8,
        name: "HCL",
        image: null
    }

];


// ===============================================================
// STUDENT PLACEMENT DATA
// ===============================================================

export const placementStudents = [

    {
        id: 1,
        name: "K. Sai Kiran",
        role: "Frontend Developer",
        company: "Infosys",
        package: "6.0 LPA",
        image: student1
    },

    {
        id: 2,
        name: "P. Anusha",
        role: "Software Engineer",
        company: "TCS",
        package: "5.5 LPA",
        image: student2
    },

    {
        id: 3,
        name: "M. Vamsi",
        role: "Python Developer",
        company: "Wipro",
        package: "5.0 LPA",
        image: student3
    },

    {
        id: 4,
        name: "G. Sai Lakshmi",
        role: "Data Analyst",
        company: "Cognizant",
        package: "4.5 LPA",
        image: null
    },

    {
        id: 5,
        name: "R. Manoj",
        role: "Software Trainee",
        company: "Capgemini",
        package: "4.2 LPA",
        image: null
    }

];