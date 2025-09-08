"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const images = [
  "/images/fit1.jpg",
  "/images/fit2.jpg",
  "/images/fit3.jpg",
  "/images/fit4.jpg",
  "/images/fit5.jpg",
];

const FitForYouCarousel = () => {
  return (
    <section className="py-16 text-center">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-black">
        It’s a fit for you
      </h2>
      <p className="text-gray-600 mt-2">if you are a…</p>

      {/* Carousel */}
      <div className="mt-10 px-4">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
          }}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false, // keeps autoplay after swipe
            pauseOnMouseEnter: true, // stops on hover (desktop)
          }}
          loop={true}
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div className="rounded-2xl overflow-hidden shadow-md">
                <img
                  src={src}
                  alt={`fit-${index}`}
                  className="w-full h-[250px] object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default FitForYouCarousel;
