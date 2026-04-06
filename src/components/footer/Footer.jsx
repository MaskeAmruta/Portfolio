import React from 'react'
import './Footer.css'
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

export const Footer = () => {
  return (
    <div className="footer">
        <div className="footer-header">
            <h1>Contact</h1>
            <h3>Feel free to reach out</h3>
        </div>
        <div className="footer-contact">
            <ul>
               <li>
                    <MdOutlineEmail />
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=amruta.kathale@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        >
                        amruta.kathale@gmail.com
                        </a>
                </li>

                <li>
                    <CiLinkedin />
                    <a href="https://linkedin.com/in/AmrutaMaske" target="_blank">
                        linkedin.com/AmrutaMaske
                    </a>
                </li>

                <li>
                    <FaGithub />
                    <a href="https://github.com/MaskeAmruta" target="_blank">
                        github.com/MaskeAmruta
                    </a>
                </li>
            </ul>

        </div >
        
    </div>
  )
}