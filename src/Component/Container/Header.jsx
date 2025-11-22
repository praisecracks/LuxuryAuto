// src/Component/Container/Header.jsx
import React, { useState } from "react";
import Logo from "../../assets/logo.png"; // replace with your general logo

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "Brands", "About", "Experience"]; // adjust as needed

  return (
    <header className="bg-black text-white fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={Logo}
              alt="Luxury Cars"
              className="h-10 w-auto transition-transform duration-300 ease-out hover:scale-110"
            />
            <span className=" ml-[-20px] sm:ml-0 sm:inline-block text-xl md:text-2xl font-orbitron tracking-widest text-yellow-400 drop-shadow-lg">
              LUXURY CARS
            </span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="relative uppercase tracking-wider text-sm text-white hover:text-yellow-400 transition-colors duration-200"
              >
                {link}
                <span className="block h-[2px] bg-yellow-400 scale-x-0 origin-left transition-transform duration-300 mt-1"></span>
              </a>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button
              aria-label="Toggle menu"
              className="w-10 h-10 flex items-center justify-center rounded-md bg-yellow-400 text-black"
              onClick={() => setMenuOpen((s) => !s)}
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                {menuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav panel */}
      <div
        className={`md:hidden fixed top-16 left-0 w-full bg-black/95 backdrop-blur-sm transition-all duration-300 ${
          menuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="block uppercase text-lg text-white hover:text-yellow-400"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
