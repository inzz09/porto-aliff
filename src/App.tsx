import React, { useEffect, useState } from "react";
import {
  FaHome,
  FaAddressCard,
  FaStar,
  FaFileAlt,
  FaEnvelope,
  FaLinkedinIn,
  FaAngleDoubleUp,
  FaInstagram,
} from "react-icons/fa";

import Header from "./components/Header";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LogoImage from "./image/logo.png";

const App: React.FC = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="font-sans text-gray-800 antialiased min-h-screen"
      style={{ backgroundColor: "#F8D056" }}
    >
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-5 h-full w-64 bg-black text-white p-6 shadow-lg z-50 overflow-y-auto flex-col">
        {/* Logo */}
        <div className="mb-12">
          <img
            src={LogoImage}
            alt="Logo"
            className="mx-auto w-48 h-48 object-contain"
          />
        </div>

        {/* Menu */}
        <nav>
          <ul className="space-y-6 text-lg">
            <li>
              <a
                href="#header"
                className="flex items-center justify-between hover:text-yellow-400 transition-colors"
              >
                Home <FaHome />
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="flex items-center justify-between hover:text-yellow-400 transition-colors"
              >
                About <FaAddressCard />
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className="flex items-center justify-between hover:text-yellow-400 transition-colors"
              >
                Experience <FaStar />
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className="flex items-center justify-between hover:text-yellow-400 transition-colors"
              >
                Portfolio <FaFileAlt />
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="flex items-center justify-between hover:text-yellow-400 transition-colors"
              >
                Contact <FaEnvelope />
              </a>
            </li>
          </ul>
        </nav>

        {/* Social */}
        <div className="mt-auto pt-10 flex justify-center gap-4">
          <a
            href="https://www.linkedin.com/in/alif-inzaghi-3700b9309"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-500 text-white p-2 rounded"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="https://www.instagram.com/4l1ef_/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-500 text-white p-2 rounded"
          >
            <FaInstagram />
          </a>
        </div>
      </aside>

      {/* Mobile Menu Button - di-nonaktifkan */}
      <div className="hidden" />

      {/* Mobile Sidebar - di-nonaktifkan */}
      {/* (Mobile sidebar is disabled and removed to avoid constant false condition error) */}

      {/* Main Content */}
      <main className="p-6 lg:ml-[272px] transition-all">
        <Header />
        <About />
        <Education />
        <Experience />
        <Portfolio />
        <Contact />
        <Footer />
      </main>

      {/* Back to Top Button */}
      {showButton && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-5 right-5 text-black text-2xl hover:scale-110 transition-transform"
          aria-label="Back to Top"
        >
          <FaAngleDoubleUp />
        </button>
      )}
    </div>
  );
};

export default App;
