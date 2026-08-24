// ===============================================================
// File Name : ContactForm.jsx
// Project   : NN IT Solutions
// Purpose   : Contact form connected to Django backend
// ===============================================================

import React, { useState } from "react";

import {
    FaUser,
    FaEnvelope,
    FaPhoneAlt,
    FaGraduationCap,
    FaPen,
    FaPaperPlane
} from "react-icons/fa";

import {
    courses
} from "./ContactData";


// ===============================================================
// COMPONENT
// ===============================================================

function ContactForm() {

    const [formData, setFormData] = useState({

        name: "",
        email: "",
        phone: "",
        course: "",
        message: ""

    });


    const [status, setStatus] = useState({

        type: "",
        message: ""

    });


    const [isSubmitting, setIsSubmitting] =
        useState(false);


    // ===========================================================
    // HANDLE CHANGE
    // ===========================================================

    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;


        // -------------------------------------------------------
        // NAME
        // Only letters and spaces
        // Maximum 30 characters
        // -------------------------------------------------------

        if (name === "name") {

            const cleanedValue =
                value.replace(/[^A-Za-z ]/g, "");

            setFormData({

                ...formData,

                name: cleanedValue.slice(0, 30)

            });

            return;

        }


        // -------------------------------------------------------
        // PHONE
        // Only numbers
        // Maximum 10 digits
        // -------------------------------------------------------

        if (name === "phone") {

            const cleanedValue =
                value.replace(/\D/g, "");

            setFormData({

                ...formData,

                phone: cleanedValue.slice(0, 10)

            });

            return;

        }


        // -------------------------------------------------------
        // OTHER FIELDS
        // -------------------------------------------------------

        setFormData({

            ...formData,

            [name]: value

        });

    };


    // ===========================================================
    // SUBMIT
    // ===========================================================

    const handleSubmit = async (event) => {

        event.preventDefault();


        setStatus({

            type: "",
            message: ""

        });


        // =======================================================
        // FRONTEND VALIDATION
        // =======================================================

        if (formData.name.trim().length === 0) {

            setStatus({

                type: "error",
                message: "Please enter your name."

            });

            return;

        }


        if (formData.name.trim().length > 30) {

            setStatus({

                type: "error",
                message: "Name must not exceed 30 characters."

            });

            return;

        }


        if (formData.phone.length !== 10) {

            setStatus({

                type: "error",
                message: "Phone number must contain exactly 10 digits."

            });

            return;

        }


        if (!formData.course) {

            setStatus({

                type: "error",
                message: "Please select a course."

            });

            return;

        }


        if (formData.message.trim().length < 10) {

            setStatus({

                type: "error",
                message: "Message must contain at least 10 characters."

            });

            return;

        }


        // =======================================================
        // SEND DATA TO DJANGO
        // =======================================================

        setIsSubmitting(true);


        try {

            const response = await fetch(

                "http://127.0.0.1:8000/api/contact/submit/",

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        name:
                            formData.name.trim(),

                        email:
                            formData.email.trim(),

                        phone:
                            formData.phone.trim(),

                        course:
                            formData.course,

                        message:
                            formData.message.trim()

                    })

                }

            );


            const data = await response.json();


            // ===================================================
            // SUCCESS
            // ===================================================

            if (response.ok) {

                setStatus({

                    type: "success",

                    message:
                        "Thank you! Your message has been submitted successfully."

                });


                // Clear form

                setFormData({

                    name: "",
                    email: "",
                    phone: "",
                    course: "",
                    message: ""

                });


            }

            // ===================================================
            // DJANGO VALIDATION ERROR
            // ===================================================

            else {

                let errorMessage =
                    "Please check your details and try again.";


                if (data.name) {

                    errorMessage =
                        data.name[0];

                }

                else if (data.email) {

                    errorMessage =
                        data.email[0];

                }

                else if (data.phone) {

                    errorMessage =
                        data.phone[0];

                }

                else if (data.course) {

                    errorMessage =
                        data.course[0];

                }

                else if (data.message) {

                    errorMessage =
                        data.message[0];

                }


                setStatus({

                    type: "error",

                    message: errorMessage

                });

            }


        }

        catch (error) {

            console.error(
                "Contact form error:",
                error
            );


            setStatus({

                type: "error",

                message:
                    "Unable to connect to the server. Please try again later."

            });

        }


        finally {

            setIsSubmitting(false);

        }

    };


    return (

        <div className="contact-form-card">


            {/* =================================================
                    FORM HEADER
            ================================================== */}

            <div className="contact-form-header">

                <div className="contact-form-header-icon">

                    <FaEnvelope />

                </div>

                <div>

                    <h3>
                        Send Us a Message
                    </h3>

                    <p>
                        Fill out the form below and we'll get
                        back to you as soon as possible.
                    </p>

                </div>

            </div>


            {/* =================================================
                    STATUS MESSAGE
            ================================================== */}

            {status.message && (

                <div
                    className={
                        status.type === "success"
                            ? "contact-status success"
                            : "contact-status error"
                    }
                >

                    {status.message}

                </div>

            )}


            {/* =================================================
                    FORM
            ================================================== */}

            <form
                onSubmit={handleSubmit}
                className="contact-form"
            >


                {/* =================================================
                        NAME + EMAIL
                ================================================== */}

                <div className="form-row">


                    {/* NAME */}

                    <div className="form-group">

                        <div className="input-icon">

                            <FaUser />

                        </div>

                        <input

                            type="text"

                            name="name"

                            placeholder="Your Name"

                            value={formData.name}

                            onChange={handleChange}

                            maxLength={30}

                            required

                        />

                    </div>


                    {/* EMAIL */}

                    <div className="form-group">

                        <div className="input-icon">

                            <FaEnvelope />

                        </div>

                        <input

                            type="email"

                            name="email"

                            placeholder="Your Email"

                            value={formData.email}

                            onChange={handleChange}

                            required

                        />

                    </div>

                </div>


                {/* =================================================
                        PHONE + COURSE
                ================================================== */}

                <div className="form-row">


                    {/* PHONE */}

                    <div className="form-group">

                        <div className="input-icon">

                            <FaPhoneAlt />

                        </div>

                        <input

                            type="tel"

                            name="phone"

                            placeholder="Phone Number"

                            value={formData.phone}

                            onChange={handleChange}

                            maxLength={10}

                            inputMode="numeric"

                            required

                        />

                    </div>


                    {/* COURSE */}

                    <div className="form-group">

                        <div className="input-icon">

                            <FaGraduationCap />

                        </div>

                        <select

                            name="course"

                            value={formData.course}

                            onChange={handleChange}

                            required

                        >

                            <option value="">

                                Interested Course

                            </option>


                            {courses.map(

                                (course, index) => (

                                    <option

                                        key={index}

                                        value={course}

                                    >

                                        {course}

                                    </option>

                                )

                            )}

                        </select>

                    </div>

                </div>


                {/* =================================================
                        MESSAGE
                ================================================== */}

                <div className="form-group textarea-group">

                    <div className="textarea-icon">

                        <FaPen />

                    </div>

                    <textarea

                        name="message"

                        placeholder="Your Message"

                        value={formData.message}

                        onChange={handleChange}

                        rows="5"

                        maxLength={500}

                        required

                    />

                </div>


                {/* =================================================
                        SUBMIT BUTTON
                ================================================== */}

                <button

                    type="submit"

                    className="contact-submit"

                    disabled={isSubmitting}

                >

                    <FaPaperPlane />

                    <span>

                        {isSubmitting
                            ? "Sending..."
                            : "Send Message"
                        }

                    </span>

                </button>


            </form>

        </div>

    );

}


export default ContactForm;