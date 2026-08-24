// ===============================================================
// File Name : ContactInfo.jsx
// Project   : NN Info Tek Solutions
// ===============================================================

import React from "react";

import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock
} from "react-icons/fa";

import {
    contactInfo
} from "./ContactData";


// ===============================================================
// COMPONENT
// ===============================================================

function ContactInfo() {

    return (

        <div className="contact-info">


            {/* =================================================
                    ADDRESS
            ================================================== */}

            <div className="contact-info-card">

                <div className="contact-info-icon">

                    <FaMapMarkerAlt />

                </div>

                <div>

                    <h4>
                        Our Address
                    </h4>

                    <p>

                        {contactInfo.address.map(
                            (line, index) => (

                                <React.Fragment key={index}>

                                    {line}

                                    <br />

                                </React.Fragment>

                            )
                        )}

                    </p>

                </div>

            </div>


            {/* =================================================
                    PHONE
            ================================================== */}

            <div className="contact-info-card">

                <div className="contact-info-icon">

                    <FaPhoneAlt />

                </div>

                <div>

                    <h4>
                        Call Us
                    </h4>

                    <p>

                        {contactInfo.phone.map(
                            (number, index) => (

                                <React.Fragment key={index}>

                                    {number}

                                    <br />

                                </React.Fragment>

                            )
                        )}

                    </p>

                </div>

            </div>


            {/* =================================================
                    EMAIL
            ================================================== */}

            <div className="contact-info-card">

                <div className="contact-info-icon">

                    <FaEnvelope />

                </div>

                <div>

                    <h4>
                        Email Us
                    </h4>

                    <p>

                        {contactInfo.email.map(
                            (email, index) => (

                                <React.Fragment key={index}>

                                    {email}

                                    <br />

                                </React.Fragment>

                            )
                        )}

                    </p>

                </div>

            </div>


            {/* =================================================
                    WORKING HOURS
            ================================================== */}

            <div className="contact-info-card">

                <div className="contact-info-icon">

                    <FaClock />

                </div>

                <div>

                    <h4>
                        Working Hours
                    </h4>

                    <p>

                        {contactInfo.workingHours.map(
                            (line, index) => (

                                <React.Fragment key={index}>

                                    {line}

                                    <br />

                                </React.Fragment>

                            )
                        )}

                    </p>

                </div>

            </div>


        </div>

    );

}


export default ContactInfo;