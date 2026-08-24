// ===============================================================
// File Name : ContactMap.jsx
// Project   : NN Info Tek Solutions
// ===============================================================

import React from "react";

import {
    FaMapMarkerAlt,
    FaExternalLinkAlt
} from "react-icons/fa";

import {
    googleMapLink,
    officeLocation
} from "./ContactData";


// ===============================================================
// COMPONENT
// ===============================================================

function ContactMap() {

    return (

        <div className="contact-map-card">


            {/* =================================================
                    LEFT CONTENT
            ================================================== */}

            <div className="contact-map-content">

                <div className="map-title">

                    <FaMapMarkerAlt />

                    <h3>
                        Find Us Here
                    </h3>

                </div>


                <p>

                    Visit our office for personalized
                    counseling and career guidance.

                </p>


                <a
                    href={googleMapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-direction-button"
                >

                    Get Directions

                    <FaExternalLinkAlt />

                </a>

            </div>


            {/* =================================================
                    MAP AREA
            ================================================== */}

            <div className="map-placeholder">

                <div className="map-grid"></div>


                {/* MAP MARKER */}

                <div className="map-marker">

                    <FaMapMarkerAlt />

                </div>


                {/* LOCATION CARD */}

                <div className="map-location-card">

                    <div className="map-location-icon">

                        <FaMapMarkerAlt />

                    </div>

                    <div>

                        <strong>
                            {officeLocation.name}
                        </strong>

                        <p>

                            {officeLocation.address}

                            <br />

                            {officeLocation.state}

                        </p>

                    </div>

                </div>

            </div>


        </div>

    );

}


export default ContactMap;