import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact
} from "react-icons/fa";
import { SiSpringboot, SiMysql } from "react-icons/si";
import "./Myskills.css";

function Myskills() {
  return (
    <section className="skills">

      {/* Title */}
      <div className="skills-title">
        <h2>
          My <span>Skills</span>
        </h2>
        <div className="underline"></div>
      </div>

      {/* Skills Grid */}
      <div className="skills-container">

        <div className="skills-card">
          <FaHtml5 className="skills-icon html" />
          <h3>HTML</h3>
        </div>

        <div className="skills-card">
          <FaCss3Alt className="skills-icon css" />
          <h3>CSS</h3>
        </div>

        <div className="skills-card">
          <FaJsSquare className="skills-icon js" />
          <h3>JavaScript</h3>
        </div>

        <div className="skills-card">
          <FaReact className="skills-icon react" />
          <h3>React</h3>
        </div>

        <div className="skills-card">
          <SiSpringboot className="skills-icon spring" />
          <h3>Spring Boot</h3>
        </div>

        <div className="skills-card">
          <SiMysql className="skills-icon mysql" />
          <h3>MySQL</h3>
        </div>
        
    </div>

    </section>
  );
}

export default Myskills;