import React from "react";

const steps = [
  {
    number: 1,
    title: (
      <>
        Take a{" "}
        <span className="bg-black text-white px-2 py-0.5 rounded-md">
          quiz 📋
        </span>
      </>
    ),
    description:
      "We will create a learning path based on your time, interests, and skill level. Find out where to start and how to reach your first income faster.",
  },
  {
    number: 2,
    title: (
      <>
        Get access to{" "}
        <span className="bg-black text-white px-2 py-0.5 rounded-md">
          courses 📚
        </span>
      </>
    ),
    description:
      "Lessons on freelancing, AI automation, bot building, and content creation. Everything is step by step: just follow the plan and apply it.",
  },
  {
    number: 3,
    title: (
      <>
        Use{" "}
        <span className="bg-black text-white px-2 py-0.5 rounded-md">
          🚀 20+
        </span>{" "}
        AI Assistants
      </>
    ),
    description:
      "Ready-made tools that will help with tasks like writing, presentations, idea generation, and creative work—based on real client cases.",
  },
  {
    number: 4,
    title: (
      <>
        Get support and{" "}
        <span className="bg-black text-white px-2 py-0.5 rounded-md">
          ready-to-use 👌
        </span>{" "}
        templates
      </>
    ),
    description:
      "Lessons on freelancing, AI automation, bot building, and content creation. Everything is step by step: just follow the plan and apply it.",
  },
  {
    number: 5,
    title: (
      <>
        Start offering{" "}
        <span className="bg-black text-white px-2 py-0.5 rounded-md">
          💻 your
        </span>{" "}
        services
      </>
    ),
    description:
      "Work through freelance platforms or connect with clients directly. Our courses give you everything to start earning.",
  },
];

const HowItWorks = () => {
  return (
    <section id="howitworks" className="relative py-16">
      <h2 className="text-center text-3xl font-bold mb-12">How It Works</h2>

      <div className="space-y-12 relative">
        {steps.map((step, index) => (
          <div
            key={step.number}
            className={`flex items-start gap-6 max-w-3xl mx-auto ${
              index % 2 === 0 ? "flex-row" : "flex-row-reverse"
            }`}
          >
            <svg
              className="absolute inset-0 w-full h-full -z-10"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 150 50 Q 300 150 150 250 Q 0 350 150 450"
                stroke="#2563eb"
                strokeWidth="2"
                strokeDasharray="4 4"
                fill="none"
              />
            </svg>

            <div className="flex-shrink-0">
              <div className="w-15 h-15 text-2xl flex items-center justify-center bg-blue-600 text-white font-bold rounded-full shadow">
                {step.number}
              </div>
            </div>

            <div className="bg-[#fafafa] rounded-xl shadow p-6 flex-1 transform transition duration-300 hover:scale-105">
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
