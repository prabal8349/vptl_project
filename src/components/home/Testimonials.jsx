import React from "react";
import { testimonialsData } from "../../data/testimonialsData";

const Testimonials = () => (
  <section id="testimonials" className="py-16 md:py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">What People Say</h2>
      <p className="text-center text-gray-600 mb-12">Hear from those who've experienced the VTPL difference</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonialsData.map((t) => (
          <div key={t.id} className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex items-center mb-4">
              <div className={`${t.bgColor} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mr-3`}>
                {t.initials}
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{t.name}</h4>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </div>
            <div className="text-yellow-400 mb-3">
              <i className="fas fa-star"/><i className="fas fa-star"/><i className="fas fa-star"/><i className="fas fa-star"/><i className="fas fa-star"/>
            </div>
            <p className="text-gray-600 italic">
              "{t.text}"
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
