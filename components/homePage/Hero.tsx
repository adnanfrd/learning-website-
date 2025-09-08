import React from "react";
import { Star, Users } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="px-6 py-16 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Start Earning as an{" "}
            <span className="text-orange-500">AI-Powered</span> Freelancer
          </h1>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            We will teach you how to build AI systems that handle business tasks
            like writing, content creation, and automation without any
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3">
              Get Your Freelancing Plan
            </button>
            <p className="text-sm text-gray-500 self-center">
              More than 1000 users are participating in our freelancing journey
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="bg-gray-100 rounded-2xl p-8 relative">
            <Image
              src="/hero-professionals-laptops.png"
              alt="Two professionals working with laptops"
              width={500}
              height={400}
              className="rounded-lg"
            />
            <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-600" />
              <span className="font-semibold">80k Users</span>
            </div>
            <div className="absolute bottom-4 right-4 bg-white rounded-lg p-3 shadow-lg flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="font-semibold">4.5 Trustpilot</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
