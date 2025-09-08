import React from "react";
import { Star, Users } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative px-6 py-16 max-w-7xl mx-auto bg-white overflow-hidden">
      {/* Background Waves */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full -z-10"
      >
        <defs>
          <pattern
            id="wave-pattern"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 30 Q 15 0, 30 30 T 60 30"
              fill="none"
              stroke="#d1d5db"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wave-pattern)" />
      </svg>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Start Earning as an{" "}
            <span className="text-orange-500 italic">AI-Powered</span> Freelancer
          </h1>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            We will teach you how to build AI agents that handle business tasks
            like writing, content creation, and automation without any
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md px-6 py-3 flex items-center justify-center">
              Get Your Freelancing Plan
              <span className="ml-2">→</span>
            </button>
            <p className="text-sm text-gray-500 self-center">
              Take the FREE quiz to get a personalized learning plan to earn
              from home!
            </p>
          </div>
        </div>

        <div className="relative">
          <Image
            src="/hero-professionals-laptops.avif"
            alt="Two freelancers with laptops"
            width={500}
            height={500}
            className="rounded-2xl"
          />
          <div className="absolute bottom-4 left-4 bg-white rounded-full px-4 py-2 shadow-md flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="font-semibold">80k Users</span>
          </div>
          <div className="absolute bottom-4 right-34 bg-white rounded-full px-4 py-2 shadow-md flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">4.5 Trustpilot</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
