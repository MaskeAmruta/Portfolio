import React from "react";
import { IoArrowForward } from "react-icons/io5";
import "./About.css";
import aboutImg from "../../assets/img2.png";

export default function About() {
  return (
    <section className="about">

      {/* Section Title */}
      <div className="about-title">
        <h2>
          About <span>Me</span>
        </h2>
        <div className="underline"></div>
      </div>

      {/* Content */}
      <div className="about-container">

        {/* Image */}
        <div className="about-image">
          <div className="image-glow"></div>
          <img src={aboutImg} alt="About" />
        </div>

        {/* Info Cards */}
        <div className="about-cards">

          {/* Card 1 */}
          <div className="about-card">
            <IoArrowForward className="icon cyan" />
            <div>
              <h3>Frontend Developer</h3>
              <p>
                I create responsive and interactive user interfaces using 
                React.js and CSS, focusing on performance,
                accessibility, and smooth user experiences.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="about-card">
            <IoArrowForward className="icon blue" />
            <div>
              <h3>Backend Developer</h3>
              <p>
                I build scalable backend systems using Spring Boot and MySQL,
                developing secure REST APIs and managing data efficiently.
              </p>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}