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
        <Link href="#courses">
          <motion.span
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 rounded transition cursor-pointer"
          >
            Courses <ArrowRight size={14} />
          </motion.span>
        </Link>
        <Link href="#howitworks">
          <motion.span
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 rounded transition cursor-pointer"
          >
            How It Works <ArrowRight size={14} />
          </motion.span>
        </Link>
        <Link href="#testimonials">
          <motion.span
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 rounded transition cursor-pointer"
          >
            Testimonials <ArrowRight size={14} />
          </motion.span>
        </Link>
        <Link href="/faqhelp">
          <motion.span
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 rounded transition cursor-pointer"
          >
            FAQ <ArrowRight size={14} />
          </motion.span>
        </Link>
        <Link href="/contact">
          <motion.span
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 rounded transition cursor-pointer"
          >
            Contact <ArrowRight size={14} />
          </motion.span>
        </Link>
        <Link href="/reviews">
          <motion.span
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 rounded transition cursor-pointer"
          >
            Reviews <ArrowRight size={14} />
          </motion.span>
        </Link>
      </div>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center space-x-4">
        <Link href="/auth/login">
          <motion.button
            whileHover={{ scale: 1.08 }}
            className="bg-gray-100 hover:bg-gray-200 text-black rounded-lg px-5 py-2 transition"
          >
            Login
          </motion.button>
        </Link>
        <Link href="/auth/chat-v3">
          <motion.button
            whileHover={{ scale: 1.08 }}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2 transition"
          >
            Start Now
          </motion.button>
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-white shadow-md md:hidden flex flex-col items-start px-6 py-4 space-y-4 z-50"
          >
            <Link href="#courses" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
              Courses
            </Link>
            <Link href="#howitworks" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
              How It Works
            </Link>
            <Link href="#testimonials" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
              Testimonials
            </Link>
            <Link href="/faqhelp" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
              FAQ
            </Link>
            <Link href="/contact" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
              Contact
            </Link>
            <Link href="/reviews" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
              Reviews
            </Link>
            <Link href="/login">
              <button className="w-full bg-gray-100 text-black px-4 py-2 rounded-md hover:bg-gray-200 transition">
                Login
              </button>
            </Link>
            <Link href="/signup">
              <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                Start Now
              </button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Header;
