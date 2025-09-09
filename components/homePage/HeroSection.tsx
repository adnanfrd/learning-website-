"use client";
import { Star, Users } from "lucide-react";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section
      className="relative px-6 py-16 max-w-7xl mx-auto bg-white overflow-hidden"
      style={{
        backgroundImage: "url('/d1slyWNLomUm7eU304IY5rDDr8.svg')",
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
      }}
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Start Earning as an{" "}
            <span className="text-[#f5a62b] italic">AI-Powered</span> Freelancer
          </h1>
          <p className="text-gray-600 px-3 text-lg mb-8 leading-relaxed">
            We will teach you how to build AI agents that handle business tasks
            like writing, content creation, and automation without any
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md px-6 py-3 flex items-center justify-center transition"
            >
              Get Your Freelancing Plan
              <span className="ml-2">→</span>
            </motion.button>
            <p className="text-sm text-gray-500 text-center">
              Take the FREE quiz to get a personalized learning plan to earn
              from home!
            </p>
          </div>
        </motion.div>

        {/* Right Image + Badges */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <Image
            src="/hero-professionals-laptops.avif"
            alt="Two freelancers with laptops"
            width={500}
            height={500}
            className="rounded-2xl"
          />

          {/* Left Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="absolute bottom-4 left-4 bg-white rounded-full px-4 py-2 shadow-md flex items-center space-x-2"
          >
            <Users className="w-5 h-5 text-blue-600" />
            <span className="font-semibold">80k Users</span>
          </motion.div>

          {/* Right Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-2 shadow-md flex items-center space-x-2"
          >
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">4.5 Trustpilot</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
