import React from "react";

const MissionVision = () => (
  <section id="about" className="py-16 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Mission & Vision</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission */}
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 p-8 rounded-xl border-l-4 border-primary-600">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
              <i className="fas fa-bullseye text-white text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
          </div>
          <p className="text-gray-700 leading-relaxed">
            To build a sustainable and clean India through efficient waste management and community participation. We are a trusted partner in Swachh Bharat Mission projects, IEC campaigns, and zero-waste initiatives across Uttar Pradesh and India.
          </p>
        </div>
        {/* Vision */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl border-l-4 border-blue-600">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mr-4">
              <i className="fas fa-eye text-white text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
          </div>
          <p className="text-gray-700 leading-relaxed">
            To create a zero-waste society by turning waste into worth. We envision a future where every community actively participates in sustainable waste management, contributing to a cleaner, greener India.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default MissionVision;
