// import React from "react";

// import {
//     FaUserGraduate,
//     FaLaptopCode,
//     FaBriefcase,
//     FaAward
// } from "react-icons/fa";

// export const heroFeatures = [

//     {
//         id: 1,
//         icon: FaUserGraduate,
//         title: "Industry Experts",
//         subtitle: "Expert Trainers"
//     },

//     {
//         id: 2,
//         icon: FaLaptopCode,
//         title: "Live Projects",
//         subtitle: "Real-Time Exposure"
//     },

//     {
//         id: 3,
//         icon: FaBriefcase,
//         title: "Placement",
//         subtitle: "Career Assistance"
//     },

//     {
//         id: 4,
//         icon: FaAward,
//         title: "Practical Skills",
//         subtitle: "Job Ready Training"
//     }

// ];


// const HeroFeatures = () => {

//     return (

//         <div className="hero-features">

//             {heroFeatures.map((feature) => {

//                 const Icon = feature.icon;

//                 return (

//                     <div
//                         className="hero-feature"
//                         key={feature.id}
//                     >

//                         <div className="feature-icon">
//                             <Icon />
//                         </div>

//                         <div className="feature-content">

//                             <h4>
//                                 {feature.title}
//                             </h4>

//                             <span>
//                                 {feature.subtitle}
//                             </span>

//                         </div>

//                     </div>

//                 );

//             })}

//         </div>

//     );
// };

// export default HeroFeatures;