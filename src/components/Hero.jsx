// src/components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section className="px-6 py-16 md:py-24 text-center md:text-left md:flex items-center justify-between max-w-7xl mx-auto">
      
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          AI-Powered Learning for <span className="text-blue-600">Future-Ready Schools</span>
        </h1>

        <p className="text-gray-600 text-lg">
          Transform your school with an all-in-one AI ecosystem designed for students, teachers, and administrators.
        </p>

        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Book a Demo
          </button>
          <button className="border px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Side (optional image/illustration) */}
      <div className="md:w-1/2 mt-10 md:mt-0">
        <div className="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center">
          <p className="text-gray-500">Illustration / Dashboard</p>
        </div>
      </div>

    </section>
  );
};

export default Hero;