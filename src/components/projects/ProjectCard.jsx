import React from 'react'
import './ProjectCard.css'

export const ProjectCard = ({ bannerImg, title, main }) => {
  return (
    <div className="project-card">
        <img src={bannerImg} alt="bannerImg" className="project-image" />
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{main}</p>
        <div className="project-btn">
            <button>Demo</button>
        </div>
    </div>
  )
}