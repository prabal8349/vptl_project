import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Transformation = () => {
  const images = [
    "/tranformationimage/WhatsApp Image 2025-10-22 at 05.14.50_42870fed.jpg",
    "/tranformationimage/WhatsApp Image 2025-10-22 at 05.17.02_6e2b5a4b.jpg",
    "/tranformationimage/WhatsApp Image 2025-10-22 at 05.17.54_d83fe823.jpg",
    "/tranformationimage/WhatsApp Image 2025-10-27 at 16.17.56_ec125e74.jpg",
    "/tranformationimage/wasteimage3.jpg.jpeg",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-900">
          Transformation Stories
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Visual proof of our impact in communities
        </p>

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          pagination={{ clickable: true }}
          spaceBetween={30}
          slidesPerView={1}
          className="rounded-xl overflow-hidden"
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="w-full h-[500px] bg-white flex items-center justify-center rounded-xl">
                <img
                  src={src}
                  alt={`Transformation ${index + 1}`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Transformation;