'use client';
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { AlignLeft, Anchor, Briefcase, IdCard, List, Mail, Megaphone, MessageCircle, Tag } from "lucide-react";

const GetSection = () => {
  return (
    <section className="bg-blue-600 rounded-3xl py-16 px-6">
      {/* Heading */}
      <div className="flex justify-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-10">
          But What You Get
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center">
        {/* Left Image with Motion */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="flex justify-center"
        >
          <Image
            src="/whatwomen.avif" // replace with your image
            alt="Woman learning with laptop"
            width={420}
            height={420}
            className="rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* Right Content */}
        <div className="grid sm:grid-cols-2 gap-6">
          {/* Card 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl p-5 shadow-md"
          >
            <div className="text-sm text-gray-600 mb-2">
              Your learning progress
            </div>
            <div className="text-gray-800 font-medium mb-2">
              12 lessons complete, you’re on a good pace!
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 w-2/3"></div>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              <span className="font-semibold">A Personalized Learning Plan</span>
              <br />
              Learn at your own pace—focused on what suits you best: writing,
              marketing, or automation.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl p-5 shadow-md"
          >
            <div className="grid grid-cols-3 gap-3 mb-4">
              <span className="bg-pink-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <Megaphone/>
              </span>
              <span className="bg-green-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <Briefcase/>
              </span>
              <span className="bg-purple-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <Mail/>
              </span>
              <span className="bg-yellow-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <Tag/>
              </span>
              <span className="bg-red-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <Anchor/>
              </span>
              <span className="bg-indigo-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <MessageCircle/>
              </span>
              <span className="bg-orange-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <AlignLeft/>
              </span>
              <span className="bg-teal-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <IdCard/>
              </span>
              <span className="bg-blue-500 text-white p-2 rounded-lg text-lg flex items-center justify-center">
                <List/>
              </span>
            </div>
            <div className="font-semibold text-gray-800 mb-2">
              Access to AI Assistants
            </div>
            <p className="text-sm text-gray-600">
              30+ top tools and GPT-powered bots at your fingertips—to speed up
              your work and handle 80% of the routine.
            </p>
          </motion.div>

          {/* Card 3 - Full Width */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-xl p-5 shadow-md sm:col-span-2"
          >
            <div className="mb-4">
              <Image
                src="/flow_img.avif" // replace with your flow/template image
                alt="Template example"
                width={600}
                height={200}
                className="rounded-md"
              />
            </div>
            <div className="font-semibold text-gray-800 mb-2">
              Step by Step Guides and Templates
            </div>
            <p className="text-sm text-gray-600">
              No empty theory. You get ready-to-use examples, checklists, and
              templates to apply right away.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GetSection;
