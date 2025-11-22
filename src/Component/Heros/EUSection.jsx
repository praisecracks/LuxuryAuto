// src/Component/Heros/EUSection.jsx
import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, AnimatePresence } from "framer-motion";
import EUHero from "./EUHero";

import bgMain from "../../assets/BG2.jpg";
import lambo from "../../assets/logo.png";
import ferrari from "../../assets/add.png";
import porsche from "../../assets/lambo-car.webp";
import rolls from "../../assets/blue-lambo.webp";

const brands = [
  { id: "lamborghini", name: "Lamborghini", bg: lambo },
  { id: "ferrari", name: "Ferrari", bg: ferrari },
  { id: "porsche", name: "Porsche", bg: porsche },
  { id: "rolls", name: "Rolls-Royce", bg: rolls },
];

const EUSection = ({ darkMode, toggleDarkMode }) => {
  const [activeBrand, setActiveBrand] = useState(brands[0].id);
  const { scrollY } = useScroll();

  const bgY = useTransform(scrollY, [0, 1000], [0, -200]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const activeBg = brands.find((b) => b.id === activeBrand)?.bg ?? bgMain;

  return (
    <section className="relative w-full min-h-screen overflow-hidden flex items-center justify-center">
      {/* Cinematic Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeBrand + (darkMode ? "dark" : "premium")}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center -z-20"
          style={{
            backgroundImage: `url(${activeBg})`,
            translateY: bgY,
            filter: darkMode ? "brightness(0.4) contrast(1.3)" : "brightness(0.9) contrast(1.1)",
          }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div
        className="absolute inset-0 -z-10 transition-all duration-700"
        style={{
          background: darkMode
            ? "linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,1))"
            : "linear-gradient(180deg, rgba(34,25,10,0.85), rgba(8,5,2,1))",
        }}
      />

      {/* Cursor Light Glow */}
      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full blur-3xl opacity-20 pointer-events-none mix-blend-screen"
        style={{
          background: darkMode
            ? "radial-gradient(circle, rgba(43, 255, 0, 0.15), transparent 70%)"
            : "radial-gradient(circle, rgba(255,230,160,0.15), transparent 70%)",
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Brand Selector */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <span className={`text-xs uppercase tracking-widest ${darkMode ? "text-gray-400" : "text-yellow-300"}`}>
              Select Brand
            </span>

            <div className="flex gap-2 items-center overflow-x-auto md:overflow-visible py-2">
              {brands.map((b) => (
                <motion.button
                  key={b.id}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setActiveBrand(b.id)}
                  className={`flex-shrink-0 text-sm px-5 py-2 rounded-md transition-all duration-500 ${
                    activeBrand === b.id
                      ? darkMode
                        ? "bg-yellow-400 text-black font-semibold"
                        : "bg-gradient-to-r from-[#cfa92a] to-[#d88f2e] text-black font-semibold"
                      : "bg-black/40 text-gray-200 hover:bg-black/30"
                  }`}
                >
                  {b.name}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Mode Toggle */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            onClick={toggleDarkMode}
            className={`px-5 py-2 rounded-md font-semibold ${
              darkMode
                ? "bg-gradient-to-r from-yellow-400 to-amber-500 text-black"
                : "bg-gradient-to-r from-[#3b2e12] via-[#1f1a10] to-[#d6aa2e] text-yellow-200"
            }`}
          >
            {darkMode ? "Premium Mode" : "Dark Mode"}
          </motion.button>
        </motion.div>

        {/* Hero Component */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBrand + (darkMode ? "dark" : "premium")}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            >
              <EUHero darkMode={darkMode} activeBrandId={activeBrand} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default EUSection;
