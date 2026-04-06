import { Routes, Route } from "react-router-dom";
import AboutNav from './components/pages/AboutNav';
import ExpNav from './components/pages/ExpNav';
import ProjectNav from './components/pages/ProjectNav';
import ContactNav from './components/pages/ContactNav';
import Navbar from "./components/navbar/Navbar";
import HomePage from "./components/HomePage/HomePage";



function App() {
  return (
    <>
      <Navbar /> 
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutNav />} />
        <Route path="/experience" element={<ExpNav />} />
        <Route path="/projects" element={<ProjectNav />} />
        <Route path="/contact" element={<ContactNav />} />
      </Routes>
    </>
  );
}

export default App;