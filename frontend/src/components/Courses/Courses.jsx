// ===============================================================
// File Name : Courses.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Main Courses Section
// ===============================================================

import React, { useState } from "react";

import {
    courseCategories,
    courses
} from "./CoursesData";

import CourseCard from "./CourseCard";

import "./Courses.css";


// ===============================================================
// COURSES COMPONENT
// ===============================================================

function Courses() {

    // ===========================================================
    // ACTIVE CATEGORY
    // ===========================================================

    const [activeCategory, setActiveCategory] =
        useState("All Courses");


    // ===========================================================
    // SHOW ALL COURSES
    // ===========================================================

    const [showAllCourses, setShowAllCourses] =
        useState(false);


    // ===========================================================
    // FILTER COURSES
    // ===========================================================

    const filteredCourses =

        activeCategory === "All Courses"

            ? courses

            : courses.filter(
                (course) =>
                    course.category === activeCategory
            );


    // ===========================================================
    // VISIBLE COURSES
    // ===========================================================

    const visibleCourses =

        showAllCourses

            ? filteredCourses

            : filteredCourses.slice(0, 4);


    // ===========================================================
    // CATEGORY CHANGE
    // ===========================================================

    const handleCategoryChange = (category) => {

        setActiveCategory(category);

        setShowAllCourses(false);

    };


    // ===========================================================
    // RETURN
    // ===========================================================

    return (

        <section
            id="courses"
            className="courses-section"
        >

            <div className="courses-container">


                {/* =================================================
                        SECTION HEADING
                ================================================== */}

                <div className="courses-heading">

                    <span className="courses-label">

                        OUR COURSES

                    </span>


                    <h2>

                        Explore Our

                        <span>
                            {" "}Courses
                        </span>

                    </h2>


                    <p>

                        Industry-focused training programs designed
                        to help you build practical skills and succeed
                        in your IT career.

                    </p>

                </div>


                {/* =================================================
                        CATEGORY FILTER
                ================================================== */}

                <div className="course-categories">

                    {courseCategories.map((category) => (

                        <button

                            key={category}

                            type="button"

                            className={

                                activeCategory === category

                                    ? "category-button active"

                                    : "category-button"

                            }

                            onClick={() =>
                                handleCategoryChange(category)
                            }

                        >

                            {category}

                        </button>

                    ))}

                </div>


                {/* =================================================
                        COURSE GRID
                ================================================== */}

                <div className="courses-grid">

                    {visibleCourses.map((course) => (

                        <CourseCard

                            key={course.id}

                            course={course}

                        />

                    ))}

                </div>


                {/* =================================================
                        VIEW ALL BUTTON
                ================================================== */}

                {filteredCourses.length > 4 && (

                    <div className="courses-button-wrapper">

                        <button

                            type="button"

                            className="view-courses-button"

                            onClick={() =>
                                setShowAllCourses(
                                    !showAllCourses
                                )
                            }

                        >

                            {showAllCourses
                                ? "Show Less"
                                : "View All Courses"
                            }


                            <span>

                                {showAllCourses
                                    ? "↑"
                                    : "→"
                                }

                            </span>

                        </button>

                    </div>

                )}

            </div>

        </section>

    );

}


export default Courses;