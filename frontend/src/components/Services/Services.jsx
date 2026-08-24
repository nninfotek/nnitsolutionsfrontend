import React, { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaCertificate,
  FaHandshake,
  FaArrowRight,
  FaUsers,
  FaCode,
} from "react-icons/fa";

import { servicesData } from "./ServicesData";
import "./Services.css";

function Services({ selectedService = null }) {
  const [activeService, setActiveService] = useState(
    selectedService || "training"
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;

      const hashMap = {
        "#training-placements": "training",
        "#software-solutions": "development",
        "#it-consulting": "consulting",
        "#it-staffing": "staffing",
      };

      const serviceId = hashMap[hash];

      if (serviceId) {
        setActiveService(serviceId);

        setTimeout(() => {
          document.getElementById("services")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 100);
      }
    };

    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const openService = (id) => {
    setActiveService(id);

    setTimeout(() => {
      document.getElementById("services")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const activeServiceData = servicesData.find(
    (service) => service.id === activeService
  );

  return (
    <section className="services-section" id="services">
      <div className="services-bg"></div>

      <div className="services-container">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="services-heading reveal">

          <span className="section-tag">
            <span></span>
            OUR SERVICES
            <span></span>
          </span>

          <h2>
            What We <span>Offer</span>
          </h2>

          <p>
            From training to technology solutions and IT staffing,
            <br />
            we help individuals and businesses achieve their goals.
          </p>

        </div>


        {/* =====================================================
            SERVICE NAVIGATION
        ===================================================== */}

        <div className="service-tabs">

          {servicesData.map((service) => {
            const Icon = service.icon;

            return (
              <button
                key={service.id}
                className={
                  activeService === service.id ? "active" : ""
                }
                onClick={() => openService(service.id)}
              >

                <span className="tab-icon">
                  <Icon />
                </span>

                <span>{service.navTitle}</span>

              </button>
            );
          })}

        </div>


        {/* =====================================================
            ACTIVE SERVICE
        ===================================================== */}

        {activeServiceData && (
          <div
            className="service-content"
            key={activeServiceData.id}
          >

            <ServiceIntro service={activeServiceData} />


            {/* =================================================
                TRAINING
            ================================================= */}

            {activeServiceData.id === "training" && (
              <TrainingService service={activeServiceData} />
            )}


            {/* =================================================
                SOFTWARE DEVELOPMENT
            ================================================= */}

            {activeServiceData.id === "development" && (
              <DevelopmentService service={activeServiceData} />
            )}


            {/* =================================================
                CONSULTING
            ================================================= */}

            {activeServiceData.id === "consulting" && (
              <ConsultingService service={activeServiceData} />
            )}


            {/* =================================================
                STAFFING
            ================================================= */}

            {activeServiceData.id === "staffing" && (
              <StaffingService service={activeServiceData} />
            )}

          </div>
        )}

      </div>
    </section>
  );
}


/* =========================================================
   SERVICE INTRO
========================================================= */

function ServiceIntro({ service }) {
  const Icon = service.icon;

  return (
    <div className="service-intro reveal">

      <div className="service-main-icon">
        <Icon />
      </div>

      <div>

        <h3>
          {highlightTitle(service.title)}
        </h3>

        <p>{service.description}</p>

        {service.subtitle && (
          <div className="service-tagline">
            {service.subtitle}
          </div>
        )}

      </div>

    </div>
  );
}


/* =========================================================
   TRAINING SERVICE
========================================================= */

function TrainingService({ service }) {
  return (
    <>
      <div className="training-grid">

        <InfoCard
          title="Who Can Enroll?"
          icon={<FaUsers />}
          items={service.whoCanEnroll}
        />

        <InfoCard
          title="Why Choose Us?"
          icon={<FaCertificate />}
          items={service.whyChooseUs}
        />

      </div>


      <div className="training-grid">

        <InfoCard
          title="Courses We Offer"
          icon={<FaCode />}
          items={service.courses}
        />

        <InfoCard
          title="Our Placement Support"
          icon={<FaHandshake />}
          items={service.placementSupport}
        />

      </div>


      <HighlightSection items={service.highlights} />


      <ProcessLine
        items={[
          {
            title: "Learn",
          },
          {
            title: "Practice",
          },
          {
            title: "Build",
          },
          {
            title: "Get Placed",
          },
        ]}
      />

    </>
  );
}


/* =========================================================
   DEVELOPMENT SERVICE
========================================================= */

function DevelopmentService({ service }) {
  return (
    <>
      <div className="two-column-service">

        <ServiceList
          title="SOFTWARE DEVELOPMENT"
          items={service.developmentServices}
        />

        <ServiceList
          title="SOFTWARE MAINTENANCE"
          items={service.maintenanceServices}
        />

      </div>


      <ProcessLine
        items={service.process}
      />


      <InfoCard
        title="Why Choose Us?"
        icon={<FaCertificate />}
        items={service.benefits}
      />

    </>
  );
}


/* =========================================================
   CONSULTING SERVICE
========================================================= */

function ConsultingService({ service }) {
  return (
    <>
      <div className="consulting-grid">

        {service.consultingServices.map((item, index) => {

          const Icon = item.icon;

          return (
            <div
              className="consulting-card reveal"
              key={item.title}
              style={{
                "--delay": `${index * 0.08}s`,
              }}
            >

              <div className="card-icon">
                <Icon />
              </div>

              <div>

                <span className="service-number">
                  {item.number || `0${index + 1}`}
                </span>

                <h4>
                  {highlightTitle(item.title)}
                </h4>

                <ul>

                  {item.points.map((point) => (
                    <li key={point}>

                      <FaCheckCircle />

                      <span>{point}</span>

                    </li>
                  ))}

                </ul>

              </div>

            </div>
          );
        })}

      </div>


      <div className="sub-heading">

        <span>OUR APPROACH</span>

        <h3>
          How We <span>Work</span>
        </h3>

      </div>


      <div className="approach-grid">

        {service.approach.map((item, index) => {

          const Icon = item.icon;

          return (
            <div
              className="approach-card reveal"
              key={item.title}
              style={{
                "--delay": `${index * 0.1}s`,
              }}
            >

              <div className="approach-icon">
                <Icon />
              </div>

              <strong>{item.title}</strong>

              {item.text && (
                <p>{item.text}</p>
              )}

              {index !== service.approach.length - 1 && (
                <FaArrowRight className="approach-arrow" />
              )}

            </div>
          );
        })}

      </div>


      <InfoCard
        title="Why NN Info Tek?"
        icon={<FaCertificate />}
        items={service.whyChoose}
      />

    </>
  );
}


/* =========================================================
   STAFFING SERVICE
========================================================= */

function StaffingService({ service }) {
  return (
    <>
      <div className="staffing-layout">

        <div>

          <div className="sub-heading left">

            <span>OUR STAFFING SERVICES</span>

            <h3>
              Staffing <span>Solutions</span>
            </h3>

          </div>

          <ServiceList
            title=""
            items={service.staffingServices}
          />

        </div>


        <div>

          <div className="sub-heading left">

            <span>INDUSTRIES WE SERVE</span>

            <h3>
              Industries
            </h3>

          </div>


          <div className="industry-grid">

            {service.industries.map((industry) => (

              <div
                className="industry-item"
                key={industry}
              >

                <FaCheckCircle />

                <span>{industry}</span>

              </div>

            ))}

          </div>

        </div>

      </div>


      <div className="sub-heading">

        <span>OUR RECRUITMENT PROCESS</span>

        <h3>
          How We <span>Recruit</span>
        </h3>

      </div>


      <ProcessLine
        items={service.recruitmentProcess}
      />


      <InfoCard
        title="Why Choose Us?"
        icon={<FaHandshake />}
        items={service.whyChoose}
      />

    </>
  );
}


/* =========================================================
   INFO CARD
========================================================= */

function InfoCard({ title, icon, items }) {
  return (
    <div className="info-card reveal">

      <div className="info-card-title">

        <span>
          {icon}
        </span>

        <h3>
          {highlightTitle(title)}
        </h3>

      </div>


      <ul>

        {items.map((item, index) => {

          const Icon = item?.icon;

          return (
            <li
              key={
                typeof item === "string"
                  ? item
                  : item.title
              }
            >

              {Icon ? (
                <Icon className="item-icon" />
              ) : (
                <FaCheckCircle className="item-icon" />
              )}


              {typeof item === "string" ? (

                <span className="simple-item">
                  {item}
                </span>

              ) : (

                <span>

                  <strong>
                    {item.title}
                  </strong>

                  {item.text && (
                    <small>
                      {item.text}
                    </small>
                  )}

                </span>

              )}

            </li>
          );
        })}

      </ul>

    </div>
  );
}


/* =========================================================
   SERVICE LIST
========================================================= */

function ServiceList({ title, items }) {
  return (
    <div className="service-list">

      {title && (
        <div className="sub-heading left">

          <span>
            {title}
          </span>

        </div>
      )}


      <div className="list-items">

        {items.map((item, index) => {

          const Icon = item.icon;

          return (
            <div
              className="service-list-item reveal"
              key={item.title || item}
              style={{
                "--delay": `${index * 0.05}s`,
              }}
            >

              {Icon && (
                <div className="list-icon">

                  <Icon />

                </div>
              )}


              <div>

                <h4>
                  {highlightTitle(item.title || item)}
                </h4>

                {item.text && (
                  <p>
                    {item.text}
                  </p>
                )}


                {item.points && (

                  <ul>

                    {item.points.map((point) => (

                      <li key={point}>

                        <FaCheckCircle />

                        <span>
                          {point}
                        </span>

                      </li>

                    ))}

                  </ul>

                )}

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}


/* =========================================================
   HIGHLIGHTS
========================================================= */

function HighlightSection({ items }) {
  return (
    <div className="highlight-section">

      <div className="sub-heading">

        <span>
          OUR TRAINING HIGHLIGHTS
        </span>

        <h3>
          Why Students <span>Choose Us</span>
        </h3>

      </div>


      <div className="highlight-grid">

        {items.map((item, index) => {

          const Icon = item.icon;

          return (
            <div
              className="highlight-card reveal"
              key={item.title}
              style={{
                "--delay": `${index * 0.08}s`,
              }}
            >

              <div className="highlight-icon">
                <Icon />
              </div>

              <h4>
                {item.title}
              </h4>

              <p>
                {item.text}
              </p>

            </div>
          );
        })}

      </div>

    </div>
  );
}


/* =========================================================
   PROCESS
========================================================= */

function ProcessLine({ items }) {
  return (
    <div className="process-wrapper">

      {items.map((item, index) => {

        const Icon = item.icon;

        const title =
          typeof item === "string"
            ? item
            : item.title;

        return (
          <React.Fragment key={title}>

            <div className="process-item">

              <div className="process-number">

                {Icon ? (
                  <Icon />
                ) : (
                  String(index + 1).padStart(2, "0")
                )}

              </div>

              <span>
                {title}
              </span>

            </div>


            {index !== items.length - 1 && (
              <FaArrowRight className="process-arrow" />
            )}

          </React.Fragment>
        );
      })}

    </div>
  );
}


/* =========================================================
   HEADING HIGHLIGHT
========================================================= */

function highlightTitle(title) {
  if (!title) return title;

  const words = title.split(" ");

  if (words.length < 2) {
    return title;
  }

  const highlightIndex =
    Math.max(0, words.length - 1);

  return (
    <>
      {words.slice(0, highlightIndex).join(" ")}{" "}
      <span className="title-highlight">
        {words[highlightIndex]}
      </span>
    </>
  );
}


export default Services;