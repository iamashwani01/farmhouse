// src/components/Navbar.jsx
import React from "react";
import { navbarData } from "../data";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-gray-800">{navbarData.logo}</h1>

        {/* Links */}
        <ul className="hidden md:flex space-x-8">
          {navbarData.links.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                className="text-gray-700 hover:text-gray-900 transition"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

      
        <a
          href={navbarData.cta.href}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          {navbarData.cta.text}
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
