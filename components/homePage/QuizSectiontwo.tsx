'use client';
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

const QuizSection = () => {
  return (
    <section className="bg-[#fafafa] py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <Image
            src="/womenmen.avif" 
            alt="Quiz section"
            width={500}
            height={500}
            className="rounded-2xl shadow-lg"
          />
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-snug">
            Take our FREE quiz to go to <br /> the next level in freelancing
            journey
          </h2>
            <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white cursor-pointer font-medium px-6 py-3 rounded-md shadow-md"
          >
            Get Your Freelancing Plan Now →
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
