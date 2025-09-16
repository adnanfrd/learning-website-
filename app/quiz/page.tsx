"use client";

import { ChevronLeft } from "lucide-react";
import React, { useState } from "react";

type Question = {
  id: number;
  text: string;
  options: string[];
};

const steps: Question[][] = [
  [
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
      options: ["5-10 hours", "10-20 hours", "20-30 hours", "30+ hours"],
    },
    {
      id: 3,
      text: "What motivates you the most?",
      options: ["More money", "Freedom", "Career growth", "Flexibility"],
    },
    {
      id: 4,
      text: "Do you prefer solo or team work?",
      options: ["Solo", "Team", "Both", "Not sure"],
    },
    {
      id: 5,
      text: "How soon do you want results?",
      options: ["1-3 months", "3-6 months", "6-12 months", "Long-term"],
    },
  ],
  [
    {
      id: 6,
      text: "Which skills do you want to improve?",
      options: ["Tech skills", "Business skills", "Marketing", "Other"],
    },
    {
      id: 7,
      text: "How much money can you invest?",
      options: ["$0", "$100-$500", "$500-$1000", "$1000+"],
    },
    {
      id: 8,
      text: "Do you enjoy risk-taking?",
      options: ["Yes", "No", "Sometimes"],
    },
    {
      id: 9,
      text: "Which industry excites you most?",
      options: ["Tech", "Finance", "E-commerce", "Other"],
    },
    {
      id: 10,
      text: "Do you want to work remotely?",
      options: ["Yes", "No", "Hybrid"],
    },
  ],
  [
    {
      id: 11,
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
      id: 12,
      text: "How much time can you dedicate weekly?",
      options: ["5-10 hours", "10-20 hours", "20-30 hours", "30+ hours"],
    },
    {
      id: 13,
      text: "What motivates you the most?",
      options: ["More money", "Freedom", "Career growth", "Flexibility"],
    },
    {
      id: 14,
      text: "Do you prefer solo or team work?",
      options: ["Solo", "Team", "Both", "Not sure"],
    },
    {
      id: 15,
      text: "How soon do you want results?",
      options: ["1-3 months", "3-6 months", "6-12 months", "Long-term"],
    },
  ],
  [
    {
      id: 16,
      text: "Which skills do you want to improve?",
      options: ["Tech skills", "Business skills", "Marketing", "Other"],
    },
    {
      id: 17,
      text: "How much money can you invest?",
      options: ["$0", "$100-$500", "$500-$1000", "$1000+"],
    },
    {
      id: 18,
      text: "Do you enjoy risk-taking?",
      options: ["Yes", "No", "Sometimes"],
    },
    {
      id: 19,
      text: "Which industry excites you most?",
      options: ["Tech", "Finance", "E-commerce", "Other"],
    },
    {
      id: 20,
      text: "Do you want to work remotely?",
      options: ["Yes", "No", "Hybrid"],
    },
  ],
   [
    {
      id: 21,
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
      id: 22,
      text: "How much time can you dedicate weekly?",
      options: ["5-10 hours", "10-20 hours", "20-30 hours", "30+ hours"],
    },
    {
      id: 23,
      text: "What motivates you the most?",
      options: ["More money", "Freedom", "Career growth", "Flexibility"],
    },
    {
      id: 24,
      text: "Do you prefer solo or team work?",
      options: ["Solo", "Team", "Both", "Not sure"],
    },
    {
      id: 25,
      text: "How soon do you want results?",
      options: ["1-3 months", "3-6 months", "6-12 months", "Long-term"],
    },
  ],
];


export default function QuizPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});
  const [showTransition, setShowTransition] = useState(false);

  const currentStep = steps[stepIndex];
  const currentQuestion = currentStep[questionIndex];

  const handleSelect = (qId: number, option: string) => {
    setAnswers({ ...answers, [qId]: option });

    if (questionIndex < currentStep.length - 1) {
      setTimeout(() => setQuestionIndex(questionIndex + 1), 400);
    } else {
      setTimeout(() => setShowTransition(true), 400);
    }
  };

  const handleContinueStep = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
      setQuestionIndex(0);
      setShowTransition(false);
    } else {
      alert("Quiz Completed 🎉");
    }
  };

  const progress = ((questionIndex + (showTransition ? 1 : 0)) / currentStep.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 bg-white text-black">
      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={() => {
              if (questionIndex > 0) setQuestionIndex(questionIndex - 1);
            }}
            className="text-xl"
          >
            <ChevronLeft />
          </button>
          <span className="text-sm text-gray-900">My Profile</span>
        </div>

        <div className="flex gap-2 justify-center mb-6">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 rounded-full  bg-gray-200 flex-1 relative overflow-hidden`}
            >
              <div
                className={`absolute top-0 left-0 h-2 transition-all ${
                  idx < stepIndex
                    ? "bg-blue-600 w-full"
                    : idx === stepIndex
                    ? "bg-blue-600"
                    : "bg-gray-200"
                }`}
                style={{
                  width:
                    idx === stepIndex
                      ? `${progress}%`
                      : idx < stepIndex
                      ? "100%"
                      : "100%",
                }}
              />
              {idx > stepIndex && <div className="w-full h-2 bg-gray-200" />}
            </div>
          ))}
        </div>
      </div>

      {showTransition ? (
        <div className="w-full max-w-2xl flex flex-col items-center text-center">
          <img
            src="/next-step.png" 
            alt="Next step"
            className="w-48 h-48 mb-6"
          />
          <button
            onClick={handleContinueStep}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
          >
            Continue
          </button>
        </div>
      ) : (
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
                onClick={() => handleSelect(currentQuestion.id, option)}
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
      )}
    </div>
  );
}
