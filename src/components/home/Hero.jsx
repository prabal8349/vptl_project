import React from "react";

const Hero = () => (
  <section id="home" className="gradient-green text-white py-20 md:py-32">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-4xl md:text-6xl font-bold font-hindi mb-6">
        एक ही उद्देश्य, स्वच्छ रहे मेरा भारत देश
      </h1>
      <p className="text-xl md:text-2xl mb-4 font-semibold">
        Ek Hi Uddesh, Swachh Rahe Mera Bharat Desh
      </p>
      <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto opacity-90">
        VTPL delivers professional door-to-door waste collection, segregation, and awareness programs across Uttar Pradesh and India. Together, we build a cleaner, greener tomorrow.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="#contact"
          className="bg-green-600 text-primary-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
        >
          Partner With Us
        </a>
        <a
          href="#services"
          className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition"
        >
          Our Services
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
