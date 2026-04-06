import React from "react";
import { TypeAnimation } from "react-type-animation";
import "./Home.css";
import image1 from "../../assets/img1.jpg";

function Home() {
  return (
    <section className="home">

      {/* Left Section */}
      <div className="home-left">
        <h1>
          Hello, I'm <span>Amruta</span>
        </h1>

        {/* ✨ Typing Animation */}
        <h2 className="typing">
          <TypeAnimation
            sequence={[
              "Java Full Stack Devloper",
              2000,
              "Backend Developer",
              2000,
              "Frontend Developer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </h2>

        <p>
          A passionate developer building modern, responsive and 
          user-friendly web applications.
        </p>

          <a href="Http://wa.me/9923140888"  target="_blank"
             rel="noopener noreferrer">
              <button>Contact Me</button>
          </a>
            


      </div>

      {/* Right Section */}
      <div className="home-right">
        <img src={image1} alt="Amruta Avatar" />
      </div>

    </section>
  );
}

export default Home;