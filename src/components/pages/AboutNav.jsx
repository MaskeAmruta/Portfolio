import React from 'react'
import './AboutNav.css'
import { IoArrowForward } from "react-icons/io5";

export default function AboutNav() {
  
  return (
    <div className="aboutNav-section">
      <div className="aboutNav-card">
            <div>
                <h1 className="aboutNav-title">About Me</h1>

                <p className="aboutNav-text">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      My name is <strong>Amruta Balasaheb Kathale</strong>. I completed my 
                  Master of Science (M.Sc.) in Computer Networking 
                  from Swami Ramanand Teerth Marathwada University, Nanded 
                  during 2010 – 2012.
                </p><br />


                <p className="aboutNav-text">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  Recently, I completed a Java Full Stack Developer course 
                  from ITCorner TV-Center Branch, Chh. Sambhajinagar.
                </p>
              </div>
          
            <div className="aboutNavSkills-container">
              
                    <div className="aboutNavSkills-box">
                      <h3>Frontend Technologies</h3>
                     <ul className="icon-list">
                        <li><IoArrowForward className="icon" /> HTML</li>
                        <li><IoArrowForward className="icon" /> CSS</li>
                        <li><IoArrowForward className="icon" /> JavaScript</li>
                        <li><IoArrowForward className="icon" /> React</li>
                      </ul>
                    </div>

                    <div className="aboutNavSkills-box">
                      <h3>Backend Technologies</h3>
                      <ul className="icon-list">
                        <li><IoArrowForward className="icon" /> Core Java</li>
                        <li><IoArrowForward className="icon" /> Advanced Java</li>
                        <li><IoArrowForward className="icon" /> Spring Boot</li>
                        <li><IoArrowForward className="icon" /> Hibernate</li>
                        <li><IoArrowForward className="icon" /> MySQL Database</li>
                      </ul>
                    </div>
          
            </div>

      </div>
    </div>
  )
}