"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 md:px-10 py-6 bg-white relative shadow-sm">
      {/* Logo */}
     <Link href="/">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="flex items-center cursor-pointer space-x-2"
      >
        <Image src="/logo.png" width={40} height={40} alt="Logo" />
        <span className="font-bold text-lg text-black">Jobescape</span>
      </motion.div>
     </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-2 font-normal space-x-8">
        {["Courses", "How It Works", "Testimonials", "FAQ", "Contact", "Reviews"].map((item) => (
          <motion.div
            key={item}
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 rounded transition"
          >
            <Link href={`#${item.toLowerCase().replace(/\s+/g, "")}`} >
              {item} <ArrowRight size={14} />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center space-x-4">
        <motion.button
          whileHover={{ scale: 1.08 }}
          className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 text-black px-4 py-2 rounded-md transition"
        >
          Login
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.08 }}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2 transition"
        >
          Start Now
        </motion.button>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-white shadow-md md:hidden flex flex-col items-start px-6 py-4 space-y-4 z-50"
          >
            {["Courses", "How It Works", "Testimonials", "FAQ", "Contact", "Reviews"].map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition"
              >
                {item}
              </Link>
            ))}
            <button className="w-full bg-gray-100 text-black px-4 py-2 rounded-md hover:bg-gray-200 transition">
              Login
            </button>
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
              Start Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;
