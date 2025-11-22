import React, { useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Header from "../Container/Header";
import { FaCarSide } from "react-icons/fa";

const About = ({ darkMode }) => {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 40]);
  const textY = useTransform(scrollY, [0, 300], [0, -20]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const carX = useMotionValue(-10);
  const springCarX = useSpring(carX, { stiffness: 200, damping: 30 });

  // Update car position based on scroll
  useEffect(() => {
    const lastScrollY = { value: 0 };
    const unsubscribe = scrollY.onChange((y) => {
      const delta = y - lastScrollY.value;
      lastScrollY.value = y;
      carX.set((prev) => {
        let next = prev + delta / 2;
        if (next > 110) next = -10;
        if (next < -10) next = 110;
        return next;
      });
    });
    return unsubscribe;
  }, [scrollY, carX]);

  // Cursor movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Generate multiple light streaks
  const streaks = Array.from({ length: 15 }).map((_, i) => ({
    size: Math.random() * 2 + 1,
    xOffset: Math.random() * window.innerWidth,
    yOffset: Math.random() * window.innerHeight,
    speed: Math.random() * 0.02 + 0.01,
    color: `rgba(255, ${Math.floor(200 + Math.random() * 55)}, 0, ${Math.random() * 0.5 + 0.2})`,
  }));

  return (
    <div className={`${darkMode ? "bg-black text-gray-100" : "bg-[#1f1a10] text-yellow-200"} min-h-screen relative overflow-hidden`}>
      <Header />

      {/* Multi-layer Parallax Background */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        {/* Layer 1: blurred city lights */}
        <motion.div
          className="absolute w-full h-full bg-[url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80')] bg-cover blur-xl opacity-30"
          animate={{ x: [0, -200, 0] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        {/* Layer 2: light streaks / roads */}
        <motion.div
          className="absolute w-full h-full bg-[url('https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1500&q=80')] bg-cover blur-2xl opacity-20"
          animate={{ x: [0, 400, 0] }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        />
        {/* Layer 3: subtle radial gradient overlay */}
        <motion.div
          className="absolute w-full h-full"
          style={{
            background: darkMode 
              ? "radial-gradient(circle, rgba(43,255,0,0.05), transparent 80%)"
              : "radial-gradient(circle, rgba(255,230,160,0.05), transparent 80%)"
          }}
        />
      </div>

      {/* Cursor-following glow */}
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl -z-10"
        style={{
          background: darkMode
            ? "radial-gradient(circle, rgba(43,255,0,0.15), transparent 70%)"
            : "radial-gradient(circle, rgba(255,230,160,0.15), transparent 70%)",
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Cursor-activated moving light streaks */}
      {streaks.map((streak, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: streak.size,
            height: streak.size * 8,
            backgroundColor: streak.color,
            top: streak.yOffset,
            left: streak.xOffset,
            opacity: 0.6,
          }}
          animate={{ x: [0, window.innerWidth * streak.speed, 0] }}
          transition={{ repeat: Infinity, duration: 3 + Math.random() * 3, ease: "linear" }}
        />
      ))}

      {/* Hero Section */}
      <motion.section
        className="relative flex flex-col items-center text-center px-4 sm:px-6 md:px-12 pt-32 md:pt-40"
        style={{ y: heroY }}
      >
        <motion.h1
          style={{ y: textY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight"
        >
          About Luxury Cars
        </motion.h1>

        <motion.p
          style={{ y: textY }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-4 max-w-3xl text-base sm:text-lg md:text-xl leading-relaxed"
        >
          Discover the pinnacle of automotive engineering. Luxury Cars combines high performance, innovation, and elegance, offering a futuristic driving experience unlike any other.
        </motion.p>

        {/* Car Icon Moving Effect */}
        <div className="relative w-full max-w-6xl h-24 mt-16 overflow-hidden">
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 text-yellow-400 text-5xl"
            style={{ x: springCarX }}
          >
            <FaCarSide />
          </motion.div>
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/20 -translate-y-1/2" />
        </div>
      </motion.section>

      {/* Mission / Vision / Values Section */}
      <section className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 space-y-20">
        {[
          {
            title: "Our Mission",
            desc: "To create a futuristic driving experience blending cutting-edge technology with timeless design. Each car is a statement of luxury, performance, and precision engineering.",
            animation: { x: -40 },
          },
          {
            title: "Our Vision",
            desc: "To redefine luxury automotive design by continuously pushing innovation, sustainability, and elegance, while maintaining unmatched craftsmanship.",
            animation: { x: 40 },
          },
        ].map((item) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, ...item.animation }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="transform-gpu"
          >
            <h2 className="text-3xl font-bold mb-4">{item.title}</h2>
            <p className="text-lg leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}

        {/* Values Cards with Hover & Micro-interaction */}
        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Performance", desc: "Precision-engineered cars delivering unmatched speed and control." },
            { title: "Innovation", desc: "Constantly pushing technological boundaries to redefine luxury." },
            { title: "Elegance", desc: "Crafted designs that embody sophistication and timeless style." },
          ].map((val) => (
            <motion.div
              key={val.title}
              className="p-6 rounded-2xl backdrop-blur-sm cursor-pointer relative overflow-hidden bg-black/20"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400/20 to-amber-500/20 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
              <h3 className="text-xl font-semibold mb-2 relative z-10">{val.title}</h3>
              <p className="text-base leading-relaxed relative z-10">{val.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default About;
