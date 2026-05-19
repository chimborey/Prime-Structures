import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Page/Header";
import Home from "./Page/Home";
import AOS from "aos";
import "aos/dist/aos.css"
import { useEffect } from "react";
import Footer from "./Page/Footer";
import Contact from "./Page/Contact";
import Project from "./Page/Project";
import Service from "./Page/Service";
import About from "./About";

export default function App() {
  // AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      once: true,
    });
  }, []);
  return (
    <BrowserRouter>
    {/* Header Page*/}
    <Header />
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/project" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {/* Footer Page */}
      <Footer />
    </BrowserRouter>
  )
}