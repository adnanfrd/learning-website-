import React from "react";
import Image from "next/image";

const QuizCTA = () => {
  return (
    <section className="relative bg-blue-600 text-center text-white py-16 rounded-3xl overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Swirl Lines Left */}
      <svg
        className="absolute top-0 left-0 h-full w-1/3 -z-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M0,300 C100,100 200,400 400,200"
          stroke="white"
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>

      {/* Swirl Lines Right */}
      <svg
        className="absolute top-0 right-0 h-full w-1/3 -z-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 400 400"
        fill="none"
      >
        <path
          d="M400,100 C250,300 150,0 0,200"
          stroke="white"
          strokeWidth="2"
          opacity="0.7"
        />
      </svg>

      {/* Heading + Subheading */}
      <h2 className="text-2xl md:text-3xl font-bold mb-3">
        Not Sure? Take a Quiz!
      </h2>
      <p className="text-sm md:text-base mb-6 text-blue-100">
        Find your path in under 5 minutes
      </p>

      {/* CTA Button */}
      <button className="bg-white text-black px-6 py-3 rounded-md shadow hover:scale-105 transition">
        Get Your Freelancing Plan Now
      </button>

      {/* Left Profile Image */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2">
        <Image
          src="/person.avif"
          alt="Profile 1"
          width={70}
          height={70}
          className="rounded-full border-4 border-white shadow-lg"
        />
      </div>

      {/* Right Profile Image */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2">
        <Image
          src="/person2.avif"
          alt="Profile 2"
          width={70}
          height={70}
          className="rounded-full border-4 border-white shadow-lg"
        />
      </div>
    </section>
  );
};

export default QuizCTA;
