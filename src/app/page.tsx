"use client";

import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Front Image */}
      <img
        src="/my-driving.jpeg"
        alt="Mujahid Driving School"
        className="w-full max-w-2xl rounded-2xl shadow-lg mb-6"
      />

      {/* Heading */}
      <h1 className="text-4xl font-bold text-blue-800 mb-4 text-center">
        Welcome to Mujahid Driving School
      </h1>

      {/* Description */}
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-6">
        Learn safe and professional driving with our certified instructors. 
        We provide car and bike driving lessons for beginners and advanced learners.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <a
          href="#about"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
        >
          About Us
        </a>
        <a
          href="#contact"
          className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
        >
          Contact
        </a>
      </div>
    </main>
  );
};

export default HomePage;
