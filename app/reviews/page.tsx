import ReviewsSection from "@/components/reviewpage/ReviewsSection";
import React from "react";

const ReviewHero = () => {
  return (
    <>
    <section className="bg-gradient-to-b from-white to-[#f6f4ff] py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        {/* Left Side - Text */}
        <div className="max-w-lg text-center md:text-left">
          {/* Badge */}
          <span className="px-4 py-1 rounded-full bg-[#ede9fe] text-[#6b21a8] text-sm font-medium">
            Jobescape Reviews
          </span>

          {/* Heading */}
          <h2 className="mt-6 text-4xl font-bold text-[#1e1b4b] leading-snug">
            Real Reviews from People <br />
            Who Started Freelancing with Us
          </h2>

          {/* Trustpilot */}
          <div className="flex items-center justify-center md:justify-start gap-2 mt-6">
            <span className="text-xl font-semibold text-[#1e1b4b]">4.6</span>
            <img
              src="/trustpilot-stars.svg"
              alt="Trustpilot stars"
              className="h-6"
            />
            <span className="text-sm text-gray-600">on Trustpilot</span>
          </div>

          {/* Button */}
          <button className="mt-8 px-6 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium rounded-lg transition">
            Read reviews
          </button>
        </div>

        <div className="mt-10 md:mt-0">
          <img
            src="/review_hero.svg"
            alt="Review illustration"
            className="w-[380px] md:w-[440px]"
          />
        </div>
      </div>
    </section>
    <ReviewsSection/>
</>
  );
};

export default ReviewHero;
