// src/Component/Hero.jsx
import React, { useState, useEffect } from "react";
import EUSection from "../Component/Heros/EUSection";

const Hero = () => {
  const [darkMode, setDarkMode] = useState(true);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <section className="transition-colors duration-500">
      <EUSection darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
    </section>
  );
};

export default Hero;
