import React from "react";
import { metricsData } from "../../data/metricsData";

const ImpactMetrics = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">Our Impact</h2>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        Real-time metrics showcasing VTPL's contribution to a cleaner India through efficient waste management.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {metricsData.map((item) => (
          <div
            key={item.id}
            className="text-center p-8 bg-gray-300 rounded-2xl shadow-md flex flex-col items-center hover:shadow-lg transition"
          >
            <div className="text-5xl font-bold text-green-600 mb-2">{item.value}{item.suffix}</div>
            <div className="text-gray-700 font-medium">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactMetrics;
