import React, { useState } from "react";
import { servicesData } from "../../data/servicesData";

const CARDS_PER_PAGE = 3;

const Services = () => {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(servicesData.length / CARDS_PER_PAGE);
  const start = page * CARDS_PER_PAGE;
  const end = start + CARDS_PER_PAGE;
  const cardsToShow = servicesData.slice(start, end);

  // Center cards: Always render three containers, pad with null for empty slots
  while (cardsToShow.length < CARDS_PER_PAGE) {
    // Add nulls before and after to center single/multiple cards
    if (cardsToShow.length % 2 === 0) cardsToShow.unshift(null);
    else cardsToShow.push(null);
  }

  const handlePrev = () => setPage((p) => (p > 0 ? p - 1 : 0));
  const handleNext = () => setPage((p) => (p < totalPages - 1 ? p + 1 : p));
  const centralizedTitleClass =
    "flex flex-col items-center w-full justify-center relative z-10";

  return (
    <section
      className="py-16 md:py-24 flex flex-col items-center bg-no-repeat bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/background/bakground.jpg')",
        minHeight: "100vh",
      }}
    >
      <div className="absolute inset-0 bg-black/40 z-0" />
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
        {/* Centered title & paragraph */}
        <div className={centralizedTitleClass}>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
            Our Services
          </h2>
          <p className="text-center text-white/90 mb-12 max-w-2xl">
            Complete waste solutions for communities and businesses.
          </p>
        </div>
        {/* Centered cards */}
        <div className="flex justify-center gap-8 mb-8 w-full">
          {cardsToShow.map((service, idx) =>
            service ? (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-lg overflow-hidden transition w-[350px] min-h-[400px] flex flex-col justify-between"
              >
                <div className="h-72 flex items-center justify-center overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    {service.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center">
                        <span className="inline-block w-5 h-5 mr-2 text-primary-600">✔</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              // Empty div for spacing when less than three cards remain
              <div key={idx} className="w-[350px] min-h-[400px] invisible" />
            )
          )}
        </div>
        {/* Cursor controls centered below cards */}
        <div className="flex justify-center gap-4">
          <button
            onClick={handlePrev}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-green-800 text-white text-2xl shadow cursor-pointer hover:bg-green-600 transition"
            aria-label="Previous"
            disabled={page === 0}
          >
            &lt;
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-green-800 text-white text-2xl shadow cursor-pointer hover:bg-green-600 transition"
            aria-label="Next"
            disabled={page === totalPages - 1}
          >
            &gt;
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
