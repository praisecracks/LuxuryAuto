// src/Component/Heros/EUHero.jsx
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

import lamboImg from "../../assets/lambo-car.webp";
import ferrariImg from "../../assets/lambo-car.webp";
import porscheImg from "../../assets/RollSUV.png";
import rollsImg from "../../assets/yellow-lambo.webp";

const brandHeroMap = {
  lamborghini: lamboImg,
  ferrari: ferrariImg,
  porsche: porscheImg,
  rolls: rollsImg,
};

const EUHero = ({ darkMode, activeBrandId = "lamborghini" }) => {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 400], [0, 60]);
  const textY = useTransform(scrollY, [0, 200], [0, -20]);

  const heroImage = brandHeroMap[activeBrandId] || brandHeroMap["lamborghini"];

  return (
    <div className="relative mt-10 md:mt-4 flex flex-col items-center text-center px-4 sm:px-6 md:px-12 overflow-hidden">
      
      {/* Soft Glow Behind Car */}
      <div className="absolute w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl -z-10 top-20" />

      {/* Hero Heading */}
      <motion.h1
        style={{ y: textY }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2 }}
        className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight ${
          darkMode ? "text-gray-100" : "text-yellow-300"
        }`}
      >
        Command the Impossible
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className={`mt-4 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed ${
          darkMode ? "text-gray-400" : "text-amber-100"
        }`}
      >
        Discover the finest automobiles engineered for performance, luxury, and style.
      </motion.p>

      {/* Hero Image */}
      <motion.div
        style={{ y: imageY }}
        initial={{ opacity: 0.9, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mt-8 w-full max-w-[1150px] rounded-2xl overflow-hidden relative"
      >
        <motion.img
          src={heroImage}
          alt={`${activeBrandId} hero`}
          className="w-full h-[min(55vh,580px)] object-cover rounded-2xl"
          draggable={false}
          whileHover={{ scale: 1.05, y: -5 }}
          transition={{ type: "spring", stiffness: 140 }}
        />
      </motion.div>

      {/* Buttons */}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {["Specs", "Gallery", "Experience Now"].map((btn) => (
          <motion.button
            key={btn}
            whileHover={{ y: -3, scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className={`px-6 py-2.5 rounded-md text-sm font-semibold transition-all duration-300 ${
              btn === "Experience Now"
                ? "bg-gradient-to-r from-yellow-400 to-amber-500 text-black hover:from-yellow-300 hover:to-yellow-500"
                : darkMode
                ? "bg-black/60 text-white hover:bg-black/80"
                : "bg-gradient-to-r from-[#3b2e12] to-[#1f1a10] text-yellow-300 hover:opacity-90"
            }`}
          >
            {btn}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default EUHero;
