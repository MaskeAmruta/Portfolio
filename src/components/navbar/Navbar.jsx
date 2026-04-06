import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { RiCloseLine, RiMenu2Line } from "@remixicon/react";
import "./Navbar.css";

const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showResume, setShowResume] = useState(false);

  return (
    <>
      <nav className="navbar">
        <h1 className="logo">Portfolio</h1>

        <ul className={`nav-links ${menu ? "active" : ""}`}>
          <li>
            <NavLink to="/" onClick={() => setMenu(false)}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" onClick={() => setMenu(false)}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/experience" onClick={() => setMenu(false)}>
              Experience
            </NavLink>
          </li>

          <li>
            <NavLink to="/projects" onClick={() => setMenu(false)}>
              Projects
            </NavLink>
          </li>
          <li>
            <button className="resume-btn" onClick={()=> setShowResume(true)}>
              View Resume
            </button>

          </li>

          <li>
            <button
              className="contact-btn"
              onClick={() => {
                setShowForm(true);
                setMenu(false);
              }}
            >
              Contact
            </button>
          </li>
        </ul>

        <div className="menu-icon">
          {menu ? (
            <RiCloseLine size={30} onClick={() => setMenu(false)} />
          ) : (
            <RiMenu2Line size={30} onClick={() => setMenu(true)} />
          )}
        </div>
      </nav>

      {/* ✅ Popup Modal */}
      {showForm && (
        <div
          className="modal-overlay"
          onClick={() => setShowForm(false)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="close-btn"
              onClick={() => setShowForm(false)}
            >
              ✖
            </span>

            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSeN83U1Um8ucshHyR57mhofKR_tinvT3DsFSUZ7W3NW2YLw-A/viewform?usp=header://docs.google.com/forms/d/e/1FAIpQLSeN83U1Um8ucshHyR57mhofKR_tinvT3DsFSUZ7W3NW2YLw-A/viewform?embedded=true"
              width="100%"
              height="700"
              title="Contact Form"
            >
              Loading...
            </iframe>
          </div>
        </div>
      )}

       {/* Resume Modal */}
        { showResume && (
          <div className="resume-model">
              <div className="resume-content">
                <span className="close-btn"
                      onClick={()=>setShowResume(false)}>
                         ✖
                </span>

                <iframe src="/AmrutaKathale-Resume.pdf"
                        title="Resume"className="resume-frame"></iframe>
                <div className="resume-actions">
                  <a href="/AmrutaKathale-Resume.pdf" download className="download-btn" >Download Resume</a>

                </div>


              </div>
          </div>
        )

        }


    </>
  );
};

export default Navbar;