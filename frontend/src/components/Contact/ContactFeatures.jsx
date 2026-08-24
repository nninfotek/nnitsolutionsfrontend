// ===============================================================
// File Name : ContactFeatures.jsx
// Project   : NN Info Tek Solutions
// ===============================================================

import React from "react";

import {
    FaUsers,
    FaBookOpen,
    FaChartLine,
    FaHeadset
} from "react-icons/fa";


// ===============================================================
// COMPONENT
// ===============================================================

function ContactFeatures() {

    const features = [

        {
            icon: <FaUsers />,
            title: "Expert Guidance",
            description: "Get advice from industry experts"
        },

        {
            icon: <FaBookOpen />,
            title: "Quality Education",
            description: "Learn from the best in the industry"
        },

        {
            icon: <FaChartLine />,
            title: "Career Growth",
            description: "Achieve your dream career"
        },

        {
            icon: <FaHeadset />,
            title: "24/7 Support",
            description: "We're here to support you"
        }

    ];


    return (

        <div className="contact-features">

            {features.map(
                (feature, index) => (

                    <div
                        className="contact-feature-card"
                        key={index}
                    >

                        <div className="feature-icon">

                            {feature.icon}

                        </div>

                        <div>

                            <h4>
                                {feature.title}
                            </h4>

                            <p>
                                {feature.description}
                            </p>

                        </div>

                    </div>

                )
            )}

        </div>

    );

}


export default ContactFeatures;