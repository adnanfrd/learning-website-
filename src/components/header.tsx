import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const Header = () => {
  return (
    <nav className="flex items-center justify-between px-10 py-6 bg-white">
      <div className="flex items-center cursor-pointer space-x-2">
        <Image src="/logo.png" width={40} height={40} alt="Logo" />
        <span className="font-bold text-lg  text-black">
          Jobescape
        </span>
      </div>

      <div className="hidden md:flex items-center gap-2 font-normal space-x-8">
        <a
          href="#courses"
          className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded-[5px] transition"
        >
          Courses <ArrowRight size={14} />
        </a>
        <a
          href="#"
          className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded-[5px] transition"
        >
          How It Works <ArrowRight size={14} />
        </a>
        <a
          href="#"
          className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded-[5px] transition"
        >
          Testimonials <ArrowRight size={14} />
        </a>
        <a
          href="#"
          className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded-[5px] transition"
        >
          FAQ <ArrowRight size={14} />
        </a>
        <a
          href="#"
          className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded-[5px] transition"
        >
          Contact <ArrowRight size={14} />
        </a>
        <a
          href="#"
          className="flex items-center gap-1 text-black py-2 px-2 hover:bg-gray-100 hover:scale-110 rounded-[5px] transition"
        >
          Reviews <ArrowRight size={14} />
        </a>
      </div>

      {/* Buttons */}
      <div className="flex items-center space-x-4">
        <Button
          variant="ghost"
          className="flex items-center gap-1 hover:scale-110 bg-gray-100 hover:bg-gray-200  text-black"
        >
          Login
        </Button>
        <Button className="bg-blue-600 hover:scale-110 hover:bg-blue-700 text-white rounded-lg px-5">
          Start Now
        </Button>
      </div>
    </nav>
  );
};

export default Header;
