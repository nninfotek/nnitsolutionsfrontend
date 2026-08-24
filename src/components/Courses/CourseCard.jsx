// ===============================================================
// File Name : CourseCard.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Individual course card
// ===============================================================

import React from "react";

import {
    FaClock,
    FaLayerGroup
} from "react-icons/fa";


// ===============================================================
// COURSE CARD COMPONENT
// ===============================================================

function CourseCard({ course }) {

    const Icon = course.icon;


    return (

        <div className="course-card">


            {/* =================================================
                    COURSE ICON
            ================================================== */}

            <div className="course-icon">

                <Icon />

            </div>


            {/* =================================================
                    COURSE CONTENT
            ================================================== */}

            <div className="course-content">

                <h3>
                    {course.title}
                </h3>


                <p>
                    {course.description}
                </p>


                {/* =================================================
                        COURSE DETAILS
                ================================================== */}

                <div className="course-details">


                    <span>

                        <span className="course-detail-icon">

                            <FaClock />

                        </span>

                        {course.duration}

                    </span>


                    <span className="course-divider"></span>


                    <span>

                        <span className="course-detail-icon">

                            <FaLayerGroup />

                        </span>

                        {course.level}

                    </span>


                </div>

            </div>

        </div>

    );

}


export default CourseCard;