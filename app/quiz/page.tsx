"use client";

import React, { useState } from "react";

type Question = {
  id: number;
  text: string;
  options: string[];
};

const questions: Question[] = [
  {
    id: 1,
    text: "What is your main goal?",
    options: [
      "Get a side-hustle and earn extra +1000$ a month",
      "Quit my 9-5 job and be my own boss",
      "Professional growth",
      "Financial freedom",
      "Travel the world",
    ],
  },
  {
    id: 2,
    text: "How much time can you dedicate weekly?",
    options: [
      "5-10 hours",
      "10-20 hours",
      "20-30 hours",
      "30+ hours",
    ],
  },
  {
    id: 3,
    text: "What motivates you the most?",
    options: [
      "More money",
      "Freedom",
      "Career growth",
      "Flexibility",
    ],
  },
];

export default function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});

  const currentQuestion = questions[currentIndex];

  const handleSelect = (option: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: option });

    if (currentIndex < questions.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 400); // auto next
    } else {
      alert("Quiz completed 🎉");
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 bg-white text-black">
      {/* Top progress + title */}
      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => setCurrentIndex(Math.max(currentIndex - 1, 0))}
            className="text-xl"
          >
            ←
          </button>
          <span className="text-sm text-blue-600">My Profile</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="w-full max-w-2xl text-center">
        <h2 className="text-2xl font-bold mb-6">{currentQuestion.text}</h2>

        <div className="flex flex-col gap-4">
          {currentQuestion.options.map((option) => (
            <label
              key={option}
              className={`border rounded-lg p-4 flex items-center justify-between cursor-pointer transition 
              ${
                answers[currentQuestion.id] === option
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-300"
              }`}
              onClick={() => handleSelect(option)}
            >
              <span>{option}</span>
              <input
                type="radio"
                name={`q-${currentQuestion.id}`}
                checked={answers[currentQuestion.id] === option}
                readOnly
                className="w-5 h-5 text-blue-600"
              />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
