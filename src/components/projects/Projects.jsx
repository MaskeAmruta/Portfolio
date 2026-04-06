import React from 'react'
import bannerImg from '../../assets/study.jpg'
import { ProjectCard } from './ProjectCard'
import './Projects.css'

export const Projects = () => {
  return (
    <div className="projects-section">
        
         <div className="project-title">
            <h2>
              My <span>Projects</span>
            </h2>
            <div className="underline"></div>
        </div>

        <div className="projects-container">
            <ProjectCard 
              bannerImg={bannerImg}
              title="Bank Management System" 
              main="This is the bank management website created using Java Servlet, JSP and MySQL database" 
            />

            <ProjectCard 
              bannerImg={bannerImg}
              title="Swimming Class Student Management System" 
              main="This website created using Java Servlet, JSP and MySQL database" 
            />

            <ProjectCard 
              bannerImg={bannerImg}
              title="Company Website" 
              main="This website created using HTML, CSS, JS, JSP, Servlet and MySQL database"
            />
        </div>
    </div>
  )
}