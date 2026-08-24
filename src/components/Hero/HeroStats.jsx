import React from "react";

import {
    FaGraduationCap,
    FaUsers,
    FaBriefcase,
    FaBookOpen
} from "react-icons/fa";

export const heroStats = [

    {
        id: 1,
        icon: FaGraduationCap,
        value: "12+",
        title: "Years of Experienced Trainers"
    },

    {
        id: 2,
        icon: FaUsers,
        value: "20+",
        title: "Students Trained & Placed"
    },

    {
        id: 3,
        icon: FaBriefcase,
        value: "10+",
        title: "Hiring Partners"
    },

    {
        id: 4,
        icon: FaBookOpen,
        value: "10+",
        title: "Courses Offered"
    }

];


const HeroStats = () => {

    return (

        <div className="hero-stats">

            {heroStats.map((stat) => {

                const Icon = stat.icon;

                return (

                    <div
                        className="hero-stat-card"
                        key={stat.id}
                    >

                        <div className="stat-icon">
                            <Icon />
                        </div>

                        <div className="stat-info">

                            <strong>
                                {stat.value}
                            </strong>

                            <span>
                                {stat.title}
                            </span>

                        </div>

                    </div>

                );

            })}

        </div>

    );
};

export default HeroStats;