
import React from "react";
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
  return (
    <section className="plant-services-section">
      <div className="plant-services-container">

        <div className="plant-services-header">
          <h2>PLANT AND SERVICES</h2>

          <p>
            We are committed to the environment and the safety and security
            of our people, both within the premises and nearby communities.
            Our process and quality control ensures zero effluent discharge
            at our facilities.
          </p>
        </div>

        <div className="plant-services-grid">
          {services.map((service) => (
            <div className="plant-service-card" key={service.id}>

              <div className="plant-service-icon">
                <img
                  src={service.icon}
                  alt={service.title}
                />
              </div>

              <div className="plant-service-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link to={service.link} className="plant-read-more">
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
