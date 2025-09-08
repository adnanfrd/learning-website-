import React from "react";

const QuizSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div>
          <img
            src="/womenmen.avif" // replace with your image path
            alt="Quiz section"
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-snug">
            Take our FREE quiz to go to <br /> the next level in freelancing
            journey
          </h2>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-md shadow-md transition">
            Get Your Freelancing Plan Now →
          </button>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
