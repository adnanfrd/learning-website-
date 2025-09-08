"use client";
import React, { useState } from "react";

const faqs = [
  {
    question: "What Jobescape is?",
    answer:
      "",
  },
  {
    question: "How can I start?",
    answer:
      "Curious about freelancing and AI but don’t know where to start? At Jobescape, we guide you step by step - no tech skills needed. Create your account, start with our “AI Starter Kit,” and explore easy tools to begin earning online. Learn, practice, and grow. Here is detailed instruction how to register.",
  },
  {
    question: "How can I cancel subscription?",
    answer: "",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index: any) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Answers to frequently asked questions.
        </p>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200 pb-4">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left font-medium text-gray-900"
              >
                {faq.question}
                <span className="text-xl">
                  {openIndex === index ? "▲" : "▼"}
                </span>
              </button>
              {openIndex === index && faq.answer && (
                <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="bg-gray-50 rounded-lg mt-10 p-6 text-center">
          <h3 className="text-lg font-bold mb-2">Still have questions?</h3>
          <p className="text-gray-600 text-sm mb-2">
            Feel free to contact our Support Team via the live messenger or email
          </p>
          <a
            href="mailto:support@jobescape.me"
            className="text-blue-600 hover:underline block mb-4"
          >
            support@jobescape.me
          </a>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-md shadow hover:bg-blue-700 transition">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
