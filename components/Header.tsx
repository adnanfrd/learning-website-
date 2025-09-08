"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 md:px-10 py-6 bg-white relative">
      {/* Logo */}
      <div className="flex items-center cursor-pointer space-x-2">
        <Image src="/logo.png" width={40} height={40} alt="Logo" />
        <span className="font-bold text-lg text-black">Jobescape</span>
      </div>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-2 font-normal space-x-8">
        <a href="#courses" className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded transition">
          Courses <ArrowRight size={14} />
        </a>
        <a href="#" className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded transition">
          How It Works <ArrowRight size={14} />
        </a>
        <a href="#" className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded transition">
          Testimonials <ArrowRight size={14} />
        </a>
        <a href="#" className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded transition">
          FAQ <ArrowRight size={14} />
        </a>
        <a href="#" className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded transition">
          Contact <ArrowRight size={14} />
        </a>
        <a href="#" className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded transition">
          Reviews <ArrowRight size={14} />
        </a>
      </div>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center space-x-4">
        <button className="flex items-center gap-1 hover:scale-110 bg-gray-100 hover:bg-gray-200 text-black px-4 py-2 rounded-md transition">
          Login
        </button>
        <button className="bg-blue-600 hover:scale-110 hover:bg-blue-700 text-white rounded-lg px-5 py-2 transition">
          Start Now
        </button>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center">
        <button onClick={() => setIsOpen(!isOpen)} className="p-2">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden flex flex-col items-start px-6 py-4 space-y-4 z-50">
          <a href="#courses" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
            Courses
          </a>
          <a href="#" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
            How It Works
          </a>
          <a href="#" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
            Testimonials
          </a>
          <a href="#" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
            FAQ
          </a>
          <a href="#" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
            Contact
          </a>
          <a href="#" className="w-full text-black hover:bg-gray-100 px-3 py-2 rounded transition">
            Reviews
          </a>
          <button className="w-full bg-gray-100 text-black px-4 py-2 rounded-md hover:bg-gray-200 transition">
            Login
          </button>
          <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
            Start Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Header;
