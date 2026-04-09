import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center shadow-sm sticky top-0 bg-white z-50">
      <h1 className="text-xl font-bold text-blue-600">
        AI Ready School
      </h1>

      <div className="hidden md:flex space-x-8 items-center">
        <a href="#products" className="hover:text-blue-600">Products</a>
        <a href="#about" className="hover:text-blue-600">About</a>
        <a href="#contact" className="hover:text-blue-600">Contact</a>

        <a href="#contact">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Book Demo
          </button>
        </a>
      </div>

      <div className="md:hidden">
        <button className="text-xl">☰</button>
      </div>
    </nav>
  );
};

export default Navbar;