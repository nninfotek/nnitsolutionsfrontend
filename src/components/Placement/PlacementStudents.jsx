// ===============================================================
// File Name : PlacementStudents.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Student Placement Success Cards
// ===============================================================

import React from "react";

import { motion } from "framer-motion";

import { FaStar } from "react-icons/fa";

import { placementStudents } from "./PlacementData";


// ===============================================================
// COMPONENT
// ===============================================================

function PlacementStudents() {

    return (

        <div className="placement-students-section">


            {/* =================================================
                    HEADING
            ================================================== */}

            <div className="placement-heading-small">

                <h3>

                    Our Students, Our

                    <span>
                        {" "}Pride
                    </span>

                </h3>

                <p>

                    Real success stories from real people

                </p>

            </div>


            {/* =================================================
                    STUDENT CARDS
            ================================================== */}

            <div className="placement-students">

                {placementStudents.map((student) => (

                    <motion.div

                        key={student.id}

                        className="placement-student-card"

                        whileHover={{
                            y: -8
                        }}

                    >


                        {/* =================================================
                                STUDENT IMAGE
                        ================================================== */}

                        <div className="student-image">

                            {student.image ? (

                                <img
                                    src={student.image}
                                    alt={student.name}
                                />

                            ) : (

                                <div className="student-placeholder">

                                    <span>
                                        Student
                                    </span>

                                </div>

                            )}

                        </div>


                        {/* =================================================
                                STUDENT DETAILS
                        ================================================== */}

                        <div className="student-details">

                            <h4>

                                {student.name}

                            </h4>

                            <p>

                                {student.role}

                            </p>


                            {/* Company */}

                            <div className="student-company">

                                {student.company}

                            </div>


                            {/* Package */}

                            <div className="student-package">

                                {student.package}

                            </div>

                        </div>


                        {/* =================================================
                                RATING
                        ================================================== */}

                        <div className="student-rating">

                            {[1, 2, 3, 4, 5].map((star) => (

                                <FaStar
                                    key={star}
                                />

                            ))}

                        </div>


                    </motion.div>

                ))}

            </div>


        </div>

    );

}


export default PlacementStudents;