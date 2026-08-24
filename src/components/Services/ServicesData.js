// ===============================================================
// File Name : ServicesData.js
// Project   : NN-IT Solutions
// Purpose   : Services section data
// ===============================================================

import {
    FaGraduationCap,
    FaCode,
    FaLaptopCode,
    FaUsers,
    FaUserTie,
    FaCloud,
    FaDatabase,
    FaMobileAlt,
    FaGlobe,
    FaShieldAlt,
    FaCog,
    FaSearch,
    FaBullseye,
    FaClipboardCheck,
    FaHandshake,
    FaFileAlt,
    FaUserCheck,
    FaChalkboardTeacher,
    FaComments,
    FaCertificate,
    FaBriefcase,
    FaNetworkWired,
    FaChartLine,
    FaTools,
    FaServer,
    FaUserFriends,
    FaChessKnight
} from "react-icons/fa";


// ===============================================================
// SERVICES DATA
// ===============================================================

export const servicesData = [

    // ===========================================================
    // 1. SOFTWARE TRAINING & PLACEMENTS
    // ===========================================================

    {
        id: "training",
        navTitle: "Software Training & Placements",
        title: "Software Training & Placements",
        subtitle: "Learn • Build • Get Placed",

        icon: FaGraduationCap,

        description:
            "Industry-focused software training with experienced trainers, real-time projects, interview preparation and placement assistance.",

        whoCanEnroll: [
            "Any Graduate (BE/B.Tech, Degree, MBA)",
            "IT / Non-IT Professionals",
            "Career Gap Students",
            "Freshers"
        ],

        courses: [
            "Java (Core & Advanced)",
            "Spring Boot & Microservices",
            "Angular",
            "Python",
            "Manual & Automation Testing",
            "DevOps",
            "Cloud (AWS / Azure)",
            "Database (SQL / NoSQL)",
            "Web Design",
            "C, C++",
            "MS Office",
            "GEN AI (Free)"
        ],

        whyChooseUs: [
            "12+ Years Realtime Experienced Trainers",
            "Live Online / Offline Classes in Telugu / English",
            "100% Placement Assistance",
            "Industry Oriented Curriculum",
            "Real Time Projects & Case Studies",
            "Updated with Latest Technologies"
        ],

        placementSupport: [
            "Personalized Career Guidance",
            "Resume Building",
            "Aptitude & Technical Training",
            "Mock Interviews",
            "Interview Preparation",
            "100% Placement Assistance",
            "Alumni & HR Network Support"
        ],

        highlights: [
            {
                icon: FaLaptopCode,
                title: "Live Projects",
                text: "Real Time Implementation"
            },
            {
                icon: FaChalkboardTeacher,
                title: "Expert Trainers",
                text: "12+ Years Industry Experience"
            },
            {
                icon: FaUserFriends,
                title: "One to One",
                text: "Mentoring & Doubt Clearing"
            },
            {
                icon: FaUsers,
                title: "Small Batches",
                text: "5-10 Students per Batch"
            },
            {
                icon: FaCertificate,
                title: "Certification",
                text: "Industry Recognized Certificate"
            }
        ]
    },


    // ===========================================================
    // 2. SOFTWARE DEVELOPMENT
    // ===========================================================

    {
        id: "development",
        navTitle: "Software Development",
        title: "Software Solutions",
        subtitle: "Build • Innovate • Grow",

        icon: FaCode,

        description:
            "We design, develop and maintain robust, scalable and secure software solutions that drive business growth and operational excellence.",

        developmentServices: [
            {
                icon: FaCode,
                title: "Custom Software Development",
                text: "Tailor-made software solutions to meet your unique business needs."
            },
            {
                icon: FaGlobe,
                title: "Web Application Development",
                text: "Scalable, secure and high-performance web applications."
            },
            {
                icon: FaMobileAlt,
                title: "Mobile Application Development",
                text: "Native and cross-platform mobile apps for iOS and Android."
            },
            {
                icon: FaCloud,
                title: "Cloud Solutions",
                text: "Cloud-native applications and migration for agility, scalability and security."
            },
            {
                icon: FaCog,
                title: "Enterprise Solutions",
                text: "ERP, CRM, portals and workflow solutions to streamline your business."
            },
            {
                icon: FaNetworkWired,
                title: "API & System Integration",
                text: "Seamless integration with third-party systems and platforms."
            },
            {
                icon: FaShieldAlt,
                title: "Secure & Scalable Architecture",
                text: "Building future-ready solutions with best security practices."
            }
        ],

        maintenanceServices: [
            {
                icon: FaTools,
                title: "Corrective Maintenance",
                text: "Quick resolution of issues and bug fixes."
            },
            {
                icon: FaChartLine,
                title: "Adaptive Maintenance",
                text: "Updating systems to adapt to changing business needs."
            },
            {
                icon: FaShieldAlt,
                title: "Preventive Maintenance",
                text: "Regular monitoring and optimization to prevent issues."
            },
            {
                icon: FaCog,
                title: "Perfective Maintenance",
                text: "Enhancements and new features to improve performance."
            },
            {
                icon: FaServer,
                title: "System Updates",
                text: "Keeping your software up-to-date with latest technologies."
            },
            {
                icon: FaUsers,
                title: "24/7 Support",
                text: "Reliable support and maintenance whenever you need it."
            },
            {
                icon: FaChartLine,
                title: "Performance Monitoring",
                text: "Continuous monitoring for better performance and reliability."
            }
        ],

        process: [
            {
                icon: FaClipboardCheck,
                title: "Requirement Analysis"
            },
            {
                icon: FaFileAlt,
                title: "Planning & Design"
            },
            {
                icon: FaCode,
                title: "Development"
            },
            {
                icon: FaClipboardCheck,
                title: "Testing & Quality Assurance"
            },
            {
                icon: FaChartLine,
                title: "Deployment"
            },
            {
                icon: FaCog,
                title: "Maintenance & Support"
            }
        ],

        benefits: [
            "Experienced Developers",
            "Quality Driven",
            "On-Time Delivery",
            "Scalable & Secure Solutions",
            "Cost Effective Services",
            "Long Term Partnership"
        ]
    },


    // ===========================================================
    // 3. IT CONSULTING
    // ===========================================================

    {
        id: "consulting",
        navTitle: "IT Consulting",
        title: "IT Consulting",
        subtitle: "Strategic Technology Solutions for Business Growth",

        icon: FaLaptopCode,

        description:
            "We understand your business needs, design the right technology strategy, implement scalable solutions and continuously optimize performance.",

        consultingServices: [
            {
                number: "01",
                icon: FaChessKnight,
                title: "IT Strategy & Digital Transformation",
                points: [
                    "Technology strategy and roadmap",
                    "Digital transformation planning",
                    "IT modernization",
                    "Business process improvement",
                    "Technology assessment and gap analysis"
                ]
            },
            {
                number: "02",
                icon: FaCode,
                title: "Software & Application Consulting",
                points: [
                    "Application architecture and design",
                    "Software solution planning",
                    "Application modernization",
                    "API & Microservices consulting",
                    "Enterprise application solutions"
                ]
            },
            {
                number: "03",
                icon: FaCloud,
                title: "Cloud Consulting",
                points: [
                    "Cloud adoption strategy",
                    "Cloud migration planning",
                    "AWS / Azure solutions",
                    "Cloud architecture",
                    "Cost optimization & scalability"
                ]
            },
            {
                number: "04",
                icon: FaCog,
                title: "DevOps & Automation Consulting",
                points: [
                    "CI/CD implementation",
                    "DevOps strategy",
                    "Build & deployment automation",
                    "Infrastructure automation",
                    "Monitoring and release management"
                ]
            },
            {
                number: "05",
                icon: FaDatabase,
                title: "Database & Integration Consulting",
                points: [
                    "Database design & optimization",
                    "Data migration",
                    "API integration",
                    "System-to-system integration",
                    "Enterprise integration solutions"
                ]
            },
            {
                number: "06",
                icon: FaShieldAlt,
                title: "Quality & Performance Consulting",
                points: [
                    "QA strategy and planning",
                    "Test automation",
                    "Performance testing",
                    "Application reliability",
                    "Quality improvement"
                ]
            }
        ],

        approach: [
            {
                icon: FaSearch,
                title: "Analyze"
            },
            {
                icon: FaBullseye,
                title: "Strategize"
            },
            {
                icon: FaCog,
                title: "Implement"
            },
            {
                icon: FaChartLine,
                title: "Optimize"
            }
        ],

        whyChoose: [
            "Experienced IT Professionals",
            "Industry-Focused Solutions",
            "Scalable & Secure Architecture",
            "Cost-Effective Technology Strategy",
            "Quality-Driven Delivery",
            "Long-Term Technology Partnership"
        ],

        goal: [
            "The Right Technology.",
            "The Right Strategy.",
            "The Right Results."
        ]
    },


    // ===========================================================
    // 4. IT STAFFING & RECRUITMENT
    // ===========================================================

    {
        id: "staffing",
        navTitle: "IT Staffing & Recruitment",
        title: "Staffing & Recruitment Solutions",
        subtitle: "Right People • Right Skills • Right Time",

        icon: FaUsers,

        description:
            "We connect businesses with skilled professionals and help job seekers build successful careers. Reliable staffing solutions for every industry.",

        staffingServices: [
            {
                icon: FaUserCheck,
                title: "Permanent Staffing",
                text: "Hire full-time talent that drives long-term success."
            },
            {
                icon: FaUsers,
                title: "Contract Staffing",
                text: "Flexible workforce for short-term and project-based needs."
            },
            {
                icon: FaUserTie,
                title: "Temporary Staffing",
                text: "Skilled professionals to support your business in peak times."
            },
            {
                icon: FaSearch,
                title: "Executive Search",
                text: "Finding leadership talent that fits your organization."
            },
            {
                icon: FaFileAlt,
                title: "Payroll Management",
                text: "End-to-end payroll processing with accuracy and compliance."
            },
            {
                icon: FaCog,
                title: "Staff Augmentation",
                text: "Extend your team with specialized skills and expertise."
            }
        ],

        industries: [
            "Information Technology",
            "Banking & Financial Services",
            "Manufacturing",
            "Healthcare & Life Sciences",
            "Retail & E-Commerce",
            "Telecommunication",
            "Education & Training",
            "Construction & Real Estate",
            "Automotive",
            "Other Industries"
        ],

        recruitmentProcess: [
            {
                icon: FaClipboardCheck,
                title: "Requirement Analysis"
            },
            {
                icon: FaSearch,
                title: "Sourcing & Talent Search"
            },
            {
                icon: FaUsers,
                title: "Screening & Interview"
            },
            {
                icon: FaClipboardCheck,
                title: "Evaluation & Shortlisting"
            },
            {
                icon: FaUserCheck,
                title: "Final Selection"
            },
            {
                icon: FaHandshake,
                title: "Onboarding & Follow-Up"
            }
        ],

        whyChoose: [
            {
                icon: FaUsers,
                title: "Experienced Recruiters",
                text: "Skilled professionals with industry expertise."
            },
            {
                icon: FaBullseye,
                title: "Right Talent",
                text: "We match the right talent to the right role."
            },
            {
                icon: FaShieldAlt,
                title: "Fast & Reliable Hiring",
                text: "Quick turnaround time without compromising quality."
            },
            {
                icon: FaBriefcase,
                title: "Cost Effective Solutions",
                text: "Flexible engagement models to suit your budget."
            },
            {
                icon: FaCertificate,
                title: "Quality Assurance",
                text: "Thorough screening for skills, experience & background."
            },
            {
                icon: FaHandshake,
                title: "Long Term Partnership",
                text: "We grow with your business."
            }
        ]
    }

];