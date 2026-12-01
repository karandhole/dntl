
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import "./PlantServices.css";

const services = [
  {
    id: "01",
    title: "Contract Manufacturing",
    description:
      "We encourage outsourcing and contract manufacturing based on our vapour phase reaction technology, offering customized manufacturing services.",
    icon: "/images/services-icon1.jpg",
    link: "#",
  },
  {
    id: "02",
    title: "R & D And Technical Support",
    description:
      "DNTL supports new product development and encourages new ideas. We also provide customized products from our existing product range and new molecule ideas.",
    icon: "/images/services-icon2.jpg",
    link: "#",
  },
];

const PlantServices = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
  const section = sectionRef.current;
  if (!section) return;

  const elements = section.querySelectorAll(
    ".plant-pop, .plant-service-card"
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => {
      element.classList.add("plant-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("plant-visible");

          // Stop observing this element after its first animation
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px",
    }
  );

  elements.forEach((element) => {
    observer.observe(element);
  });

  return () => observer.disconnect();
}, []);
  return (
    <section className="plant-services-section" ref={sectionRef}>
      <div className="plant-services-container">

        {/* SECTION HEADER */}
        <div className="plant-services-header">
          <h2 className="plant-pop">
            PLANT AND SERVICES
          </h2>

          <p className="plant-pop plant-delay-1">
            We are committed to the environment and the safety and security
            of our people, both within the premises and nearby communities.
            Our process and quality control ensures zero effluent discharge
            at our facilities.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="plant-services-grid">
          {services.map((service, index) => (
            <div
              className={`plant-service-card plant-pop ${
                index === 0 ? "plant-delay-1" : "plant-delay-2"
              }`}
              key={service.id}
            >
              <div className="plant-service-icon">
                <img
                  src={service.icon}
                  alt={service.title}
                />
              </div>

              <div className="plant-service-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link
                  to={service.link}
                  className="plant-read-more"
                >
                  <span>Read More</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PlantServices;
