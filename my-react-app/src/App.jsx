import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#2B332C] dark:bg-[#131715] dark:text-[#E5ECE6] transition-colors duration-300">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-6">
        {currentPage === "home" && <Intro setCurrentPage={setCurrentPage} />}
        {currentPage === "about" && <About />}
        {currentPage === "projects" && <Projects />}
        {currentPage === "contact" && <Contact />}
      </main>

      <Footer />
    </div>
  );
}
