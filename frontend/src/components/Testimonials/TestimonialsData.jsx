// ===============================================================
// File Name : TestimonialsData.jsx
// Project   : NN Info Tek Solutions
// Purpose   : Testimonials Section Data
// ===============================================================

import {
    placementStudents
} from "../Placement/PlacementData";


// ===============================================================
// TESTIMONIAL DATA
// Reusing the same students and images from Placements
// ===============================================================

const testimonials = placementStudents.map((student) => ({

    id: student.id,

    name: student.name,

    role: student.role,

    company: student.company,

    package: student.package,

    image: student.image,

    message:
        "The training and practical learning experience at NN Info Tek Solutions helped me improve my technical skills, gain confidence and prepare for my career."

}));


export default testimonials;