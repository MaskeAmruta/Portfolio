import React from 'react'
import Home from '../home1/Home'
import Navbar from '../navbar/Navbar'
import About from '../about/About'
import Myskills from '../myskills/Myskills'
import { Projects } from '../projects/Projects'
import { Footer } from '../footer/Footer'


export default function HomePage() {
  return (
    <div>
        <Navbar />
        <Home />
        <About />
        <Myskills />
        <Projects />
        <Footer />

    </div>
  )
}

