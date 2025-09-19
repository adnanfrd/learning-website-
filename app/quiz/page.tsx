"use client";

import { ChevronLeft } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type Item =
  | {
      id: string;
      type: "radio"; // auto-next on selection
      text: string;
      options: string[];
    }
  | {
      id: string;
      type: "checkbox"; // requires at least one checked, explicit Continue button
      text: string;
      options: string[];
    }
  | {
      id: string;
      type: "transition"; // image + text + Continue
      title: string;
      description?: string;
      image?: string;
      hideBars?: boolean;
    }
  | {
      id: string;
      type: "scale"; // 1 - 5, auto-next on selection
      text: string;
      textbox?: string;
    }
  | {
      id: string;
      type: "yesno"; // simple yes/no auto-next
      text: string;
      options: string[];
    }
  | {
      id: string;
      type: "input"; // input + continue
      title: string;
      placeholder?: string;
    }
  | {
      id: string;
      type: "content"; // logo/text/rating style content + continue
      title?: string;
      paragraphs?: string[];
      image?: string;
      ratingsBlock?: boolean;
    };

type Step = {
  id: string;
  items: Item[]; // each step should have 5 items in general, but some items may be content pages
};

const steps: Step[] = [
  {
    id: "bar-1",
    items: [
      {
        id: "1",
        type: "radio",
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
        id: "2",
        type: "radio",
        text: "Which one describes you best?",
        options: [
          "Full-time worker",
          "Business owner",
          "Service worker",
          "Freelancer",
          "Currently unemployed",
        ],
      },
      {
        id: "3",
        type: "checkbox",
        text: "What challenges are you facing in your current job?",
        options: [
          "Low salary",
          "Lack of free time",
          "Feeling stuck",
          "Poor work-life balance",
          "Burnout and too much stress",
          "Toxic work culture",
          "No recognition",
        ],
      },
      {
        id: "4",
        type: "transition",
        title: "We know how to help you!",
        description:
          "120 000 people became AI-experts with us and left their work related struggles in the past!",
        image: "/trans1.png",
        hideBars: true,
      },
      {
        id: "5",
        type: "radio",
        text: "Have you tried earning online before?",
        options: [
          "Yes, but it didn't work out",
          "No, I don't know where to start",
          "I tried, but everything seemed too complicated",
          "Yes, and I still want to try",
        ],
      },
      // Note: Steps are allowed to contain more than 5 items — progress per step is calculated by answered items / total items
      {
        id: "6",
        type: "radio",
        text: "What’s stopping you from trying AI to earn online?",
        options: [
          "I'm afraid it's not for me",
          "It's hard to understand AI",
          "I think it's only for programmers",
          "I don't have time to learn",
          "It all seems too new and confusing",
        ],
      },
      {
        id: "7",
        type: "scale",
        text: "How true is this for you?",
        textbox:
          '"I like the idea of earning with AI, but I’m not sure I can actually do it."',
      },
      {
        id: "8",
        type: "scale",
        text: "How true is this for you?",
        textbox:
          '"I know I’m capable of more, but I don’t know where to start — and that frustrates me."',
      },
      {
        id: "9",
        type: "yesno",
        text: "Do you have coding experience?",
        options: ["Yes", "No"],
      },
      {
        id: "10",
        type: "transition",
        title: "Your coding skills are a huge advantage",
        description:
          "With your coding skills you can master AI in just 1 week! Just use our step-by-step guide.",
        image: "/whatwomen.avif",
        hideBars: true,
      },
      {
        id: "11",
        type: "content",
        title: "120k+ users started freelancing career with us",
        paragraphs: [
          "4.6 out of 5 — user reviews",
          "Ina K. | NY, USA — Great support, real results. Their team helped me get started with AI customer bots on WhatsApp and email. I’ve made $2,300 so far. (March 13, 2025)",
          "Emma R. | UK — Didn’t expect much… but it actually works! I built a WhatsApp chatbot for a local store and made $750. (June 3, 2025)",
          "Carlos M. | California, USA — Side hustle turned full-time income — now building AI sales agents. (April 28, 2025)",
        ],
        image: "/logo.png",
        ratingsBlock: true,
      },
    ],
  },
  {
    id: "bar-2",
    items: [
      {
        id: "2-1",
        type: "radio",
        text: "How satisfied are you with your current financial situation?",
        options: [
          "I'm more than happy",
          "I'd like more stability",
          "I'm struggling financially",
          "I don't want to answer",
        ],
      },
      {
        id: "2-2",
        type: "radio",
        text: "When did you start thinking about making extra income?",
        options: [
          "I’m always looking for new opportunities",
          "I’ve been thinking about it for a few months",
          "I’ve only started thinking about it recently",
          "I haven’t thought about it, but it sounds interesting",
        ],
      },
      {
        id: "2-3",
        type: "radio",
        text: "How much money do you want to make a year?",
        options: ["$30,000-$50,000", "$50,000-$100,000", "$100,000 and more"],
      },
      {
        id: "2-4",
        type: "transition",
        title: "Leave Financial Stress and Worries Behind!",
        description:
          "You can start building AI chatbots with us and sell one chatbot for average $2000.\n\nThis course is for educational purposes only and does not guarantee specific results. Success depends on individual effort and application.",
        image: "/income.png",
      },
      {
        id: "2-5",
        type: "radio",
        text: "What type of work environment suits you best?",
        options: [
          "Remote/flexible",
          "Creative and free",
          "Traditional office",
          "Fast-paced",
          "Other",
        ],
      },
      {
        id: "2-6",
        type: "radio",
        text: "How many hours do you typically work each day?",
        options: [
          "Less than 4 hours",
          "4-6 hours",
          "6-8 hours",
          "More than 8 hours",
        ],
      },
      {
        id: "2-7",
        type: "radio",
        text: "How many hours do you prefer to work each day?",
        options: [
          "Less than 4 hours",
          "4-6 hours",
          "6-8 hours",
          "More than 8 hours",
        ],
      },
      {
        id: "2-8",
        type: "radio",
        text: "How many hours do you spend on social media (tiktok, instagram, youtube) each day?",
        options: ["0-1 hours", "1-3 hours", "3-5 hours", "More than 5 hours"],
      },
      {
        id: "2-9",
        type: "transition",
        title: "Imagine building AI chatbots",
        description:
          "Setting up one chatbot takes as little as 2 hours, depending on the complexity - and can get you anywhere from $2000 to $10000.\n\nThis course is for educational purposes only and does not guarantee specific results. Success depends on individual effort and application.",
        image: "/chatbot.png",
      },
    ],
  },
  {
    id: "bar-3",
    items: [
      {
        id: "3-1",
        type: "radio",
        text: "What’s the most exciting thing about AI freelancing for you?",
        options: [
          "High earning potential",
          "Flexibility & remote work",
          "Automating work & scaling income",
          "Learning cutting-edge AI skills",
        ],
      },
      {
        id: "3-2",
        type: "checkbox",
        text: "Which AI tools are you familiar with? Choose all that apply",
        options: [
          "🤖 ChatGPT",
          "🧠 Claude",
          "🌌 Gemini",
          "🎨 Midjourney",
          "🖼️ DALL-E",
          "🎥 Runway",
          "🎙️ Eleven Labs",
          "No experience yet, but I’m excited to learn",
        ],
      },
      {
        id: "3-3",
        type: "radio",
        text: "Did you know that with JobEscape, you get free access to 15+ AI tools in one place?",
        options: ["Yes, that sounds amazing!", "No, but I want to learn more!"],
      },
      {
        id: "3-4",
        type: "transition",
        title:
          "Get free access to 15+ AI tools from JobEscape – text, images, video, voice automation, and more!",
        image: "/mobile.png",
      },
      {
        id: "3-5",
        type: "radio",
        text: "Would you try an easy tech skill that can make you money fast?",
        options: [
          "Sounds exciting - I'm ready to learn!",
          "Not sure yet - I need more info",
        ],
      },
      {
        id: "3-6",
        type: "radio",
        text: "Do you know how AI business automation work?",
        options: ["Yes", "No, I want to know"],
      },
      {
        id: "3-7",
        type: "transition",
        title: "AI Chatbot for Customer Support",
        description:
          "💰 Freelancer Cost: $500 - $5,000\n\nAnswers customer inquiries 24/7\nHandles order tracking and issue resolution\nIntegrates with WhatsApp, Facebook, and etc.\nUses NLP to understand and respond conversationally.",
        image: "/support.png",
      },
      {
        id: "3-8",
        type: "transition",
        title: "AI Sales Agent",
        description:
          "💰 Freelancer Cost: $2,000 - $10,000\n\nAutomates lead generation\nQualifies leads using AI-driven conversations\nEngages and nurtures leads through emails and messages.\nIntegrates with CRM systems (Salesforce, HubSpot).",
        image: "/support.png",
      },
      {
        id: "3-9",
        type: "transition",
        title: "AI Marketing Agent – Automated Social Media Posting",
        description:
          "Freelancer Cost: $3,000 - $12,000\n\nAutomates social media posting & scheduling\nAnalyzes market trends and audience engagement\nCreates AI-generated content (text, images, videos)\nRuns AI-optimized ad campaigns.",
        image: "/support.png",
      },
      {
        id: "3-10",
        type: "transition",
        title: "AI-Based Resume Screening for HR",
        description:
          "Freelancer Cost: $2,500 - $8,000\n\nScans and ranks resumes based on job descriptions\nUses NLP to match skills and experience\nFilters out irrelevant applications.\nReduces HR workload by up to 70%.",
        image: "/support.png",
      },
      {
        id: "3-11",
        type: "radio",
        text: "Did you know what methods of finding clients there are?",
        options: ["Yes, I'm experienced freelancer", "No, I want to know"],
      },
      {
        id: "3-12",
        type: "transition",
        title: "83.3% Success Rate",
        description:
          "We will show you all the methods of finding clients and consider all channels, so you will definitely find your client. 83.3% of our students find their first client within 1 month.",
        image: "/next-step.png",
      },
      {
        id: "3-13",
        type: "input",
        title:
          "At what price would a personal freelancing plan with 15+ free AI tools start to feel too expensive?",
        placeholder: "Enter amount",
      },
      {
        id: "3-14",
        type: "transition",
        title: "Here’s Your AI-Driven Income Growth Profile",
        image: "/next-step.png",
      },
    ],
  },
  {
    id: "bar-4",
    items: [
      {
        id: "4-1",
        type: "radio",
        text: "Do you have specific reason for starting making money online?",
        options: [
          "Get out of debts",
          "Go on a vacation",
          "Have a perfect wedding",
          "Get a new car",
          "Buy an apartment",
          "Close student loan",
          "Other",
        ],
      },
      {
        id: "4-2",
        type: "radio",
        text: "How much do you plan to make to achieve your goal?",
        options: [
          "Up to $2000",
          "$2000-$5000",
          "$5000-$10000",
          "More than $10000",
        ],
      },
      {
        id: "4-3",
        type: "radio",
        text: "How much time do you want to dedicate to achieve your goal?",
        options: [
          "15-20 minutes a day",
          "20-30 minutes a day",
          "30-60 minutes a day",
          "More than 60 minutes a day",
        ],
      },
      {
        id: "4-4",
        type: "transition",
        title: "Your Personal AI-Driven Income Growth Plan",
        description:
          "We predict you'll have $5000-$10000 by 01 Dec\nYour big goal: Close student loan",
        image: "/next-step.png",
      },
      {
        id: "4-5",
        type: "transition",
        title: "Ready? We'll move on in 10 seconds...",
        description: "Automatic move to next after 10s",
        image: "/next-step.png",
      },
      {
        id: "4-6",
        type: "input",
        title: "Enter your email to get your personal AI-Expert Plan",
        placeholder: "email@domain.com",
      },
      {
        id: "4-7",
        type: "input",
        title: "What is your name?",
        placeholder: "Your name",
      },
      {
        id: "4-8",
        type: "transition",
        title: "adnan, your 4-week AI-Expert Plan is ready!",
        description: "",
        image: "/next-step.png",
      },
    ],
  },
  {
    id: "bar-5",
    items: [
      {
        id: "5-1",
        type: "radio",
        text: "How confident are you in starting your AI freelancing journey?",
        options: [
          "Very confident",
          "Somewhat confident",
          "Neutral",
          "Not very confident",
          "Not confident at all",
        ],
      },
      {
        id: "5-2",
        type: "checkbox",
        text: "Which areas would you like to focus on in your AI freelancing plan? Choose all that apply",
        options: [
          "Building AI chatbots",
          "Creating AI marketing content",
          "Automating business processes",
          "Learning AI tool integrations",
          "Finding clients",
        ],
      },
      {
        id: "5-3",
        type: "radio",
        text: "What is your preferred learning style?",
        options: [
          "Step-by-step guides",
          "Video tutorials",
          "Hands-on projects",
          "Live workshops",
          "Self-paced reading",
        ],
      },
      {
        id: "5-4",
        type: "transition",
        title: "Your Journey to AI Freelancing Starts Now!",
        description:
          "With JobEscape, you’ll get tailored resources to match your learning style and goals. Get ready to build your first AI project!",
        image: "/next-step.png",
      },
      {
        id: "5-5",
        type: "transition",
        title: "Finalizing Your AI-Expert Plan...",
        description:
          "We’re putting the finishing touches on your personalized plan. Ready to dive in?",
        image: "/next-step.png",
      },
    ],
  },
];

export default function QuizPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [checkboxState, setCheckboxState] = useState<
    Record<string, Set<string>>
  >({});
  const [hideBars, setHideBars] = useState(false);
  const router = useRouter();

  const currentStep = steps[stepIndex];
  const currentItem = (currentStep && currentStep.items[itemIndex]) || null;

  useEffect(() => {
    // update hideBars if current item requests it
    setHideBars(!!(currentItem && (currentItem as any).hideBars));
  }, [currentItem]);

  // compute per-step progress as answered items / total items * 100
  const answeredCount = currentStep
    ? currentStep.items.filter((it) => {
        if (it.type === "checkbox") {
          const s = checkboxState[it.id];
          return s && s.size > 0;
        }
        return (
          answers[it.id] !== undefined &&
          answers[it.id] !== null &&
          answers[it.id] !== ""
        );
      }).length
    : 0;
  const progress = currentStep
    ? Math.round((answeredCount / currentStep.items.length) * 100)
    : 0;

  const goPrev = () => {
    // go back one item if possible
    if (itemIndex > 0) {
      setItemIndex(itemIndex - 1);
    } else if (stepIndex > 0) {
      // go to last item of prev step
      const prevLen = steps[stepIndex - 1].items.length;
      setStepIndex(stepIndex - 1);
      setItemIndex(prevLen - 1);
    }
  };

  const handleRadio = (id: string, value: string, autoNext = true) => {
    setAnswers((s) => ({ ...s, [id]: value }));

    if (autoNext) {
      // move to next item or show transition depending
      setTimeout(() => {
        moveNext();
      }, 300);
    }
  };

  const handleCheckboxToggle = (id: string, option: string) => {
    setCheckboxState((s) => {
      const prev = s[id] ? new Set(Array.from(s[id])) : new Set<string>();
      if (prev.has(option)) prev.delete(option);
      else prev.add(option);
      return { ...s, [id]: prev };
    });
  };

  const handleContinue = (fromTransition = false) => {
    // For checkbox, ensure at least one selected
    const cur = currentItem;
    if (!cur) return;
    if (cur.type === "checkbox") {
      const chosen = checkboxState[cur.id];
      if (!chosen || chosen.size === 0) {
        // don't move
        return;
      } else {
        // store as array
        setAnswers((s) => ({ ...s, [cur.id]: Array.from(chosen) }));
      }
    }
    if (cur.type === "input") {
      // ensure value is set (we store in answers already via input)
      if (!answers[cur.id]) return;
    }

    moveNext();
  };

  const moveNext = () => {
    const step = steps[stepIndex];
    if (!step) return;

    if (itemIndex < step.items.length - 1) {
      setItemIndex(itemIndex + 1);
    } else {
      // completed this step -> move to next step and reset item index
      if (stepIndex < steps.length - 1) {
        setStepIndex(stepIndex + 1);
        setItemIndex(0);
      } else {
        // all steps done -> final action (route)
        router.push("/selling-page");
      }
    }
  };

  // special behavior: for certain transition items we auto-advance after 10s
  useEffect(() => {
    if (!currentItem) return;
    if (
      currentItem.type === "transition" &&
      currentItem.title?.includes("10 seconds")
    ) {
      const t = setTimeout(() => {
        moveNext();
      }, 10000);
      return () => clearTimeout(t);
    }
  }, [currentItem]);

  // Handle input changes
  const setInput = (id: string, value: string) => {
    setAnswers((s) => ({ ...s, [id]: value }));
  };

  // Render top progress bars (one small bar per step)
  const renderTopBars = () => {
    return (
      <div className="flex gap-2 justify-center mb-6 w-full">
        {steps.map((s, idx) => {
          const isPast = idx < stepIndex;
          const isCurrent = idx === stepIndex;
          const widthStyle = isPast
            ? "100%"
            : isCurrent
            ? `${progress}%`
            : "0%";
          return (
            <div
              key={s.id}
              className="h-3 rounded-full bg-gray-200 flex-1 relative overflow-hidden"
            >
              <div
                className={`absolute top-0 left-0 h-3 transition-all`}
                style={{
                  width: widthStyle,
                  background: isPast || isCurrent ? "#2563EB" : "#E5E7EB", // blue-600 or gray-200
                }}
              />
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 bg-white text-black">
      <div className="w-full max-w-4xl">
        <div className="relative flex items-center mb-4">
          <button onClick={goPrev} className="text-2xl cursor-pointer">
            <ChevronLeft />
          </button>
          {currentItem &&
            (["transition", "content", "input"].includes(currentItem.type) ? (
              <div className="absolute left-1/2 -translate-x-1/2">
                <Image
                  src="/logo_white_desktop.webp"
                  alt="Logo"
                  width={120}
                  height={120}
                  className="h-auto w-[120px]"
                />
              </div>
            ) : (
              <span className="absolute left-1/2 -translate-x-1/2 text-lg text-gray-900 font-medium">
                My Profile
              </span>
            ))}
        </div>

        {!hideBars && renderTopBars()}
      </div>

      <div className="w-full max-w-2xl text-center">
        {!currentItem ? (
          <div>No more items</div>
        ) : (
          <>
            {/* Render by type */}
            {currentItem.type === "radio" && (
              <div>
                <h2 className="text-2xl md:text-4xl font-semibold mb-6">
                  {currentItem.text}
                </h2>
                <div className="flex flex-col gap-4">
                  {currentItem.options.map((opt) => (
                    <label
                      key={opt}
                      className={`border rounded-lg p-4 flex items-center justify-between cursor-pointer transition
          ${
            answers[currentItem.id] === opt
              ? "border-blue-600 bg-blue-50"
              : "border-gray-300"
          }`}
                      onClick={() => handleRadio(currentItem.id, opt, true)}
                    >
                      <span className="text-left">{opt}</span>

                      {/* Custom radio with tick */}
                      <span
                        className={`w-5 h-5 flex items-center justify-center rounded-full border transition
              ${
                answers[currentItem.id] === opt
                  ? "bg-blue-600 border-blue-600"
                  : "border-gray-400"
              }`}
                      >
                        {answers[currentItem.id] === opt && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {currentItem.type === "yesno" && (
              <div>
                <h2 className="text-2xl md:text-4xl font-semibold mb-6">
                  {currentItem.text}
                </h2>
                <div className="flex flex-col gap-4">
                  {currentItem.options.map((opt) => (
                    <label
                      key={opt}
                      className={`border rounded-lg p-4 flex items-center justify-between cursor-pointer transition
                    ${
                      answers[currentItem.id] === opt
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-300"
                    }`}
                      onClick={() => handleRadio(currentItem.id, opt, true)}
                    >
                      <span className="text-left">{opt}</span>
                      <input
                        type="radio"
                        name={`q-${currentItem.id}`}
                        checked={answers[currentItem.id] === opt}
                        readOnly
                        className="w-5 h-5 text-blue-600"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}

            {currentItem.type === "checkbox" && (
              <div>
                <h2 className="text-2xl md:text-4xl font-semibold mb-6">
                  {currentItem.text}
                </h2>
                <div className="flex flex-col gap-4 mb-6">
                  {currentItem.options.map((opt) => {
                    const set = checkboxState[currentItem.id];
                    const checked = set ? set.has(opt) : false;
                    return (
                      <label
                        key={opt}
                        className={`border rounded-lg p-4 flex items-center justify-between cursor-pointer transition
                      ${
                        checked
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-300"
                      }`}
                        onClick={() =>
                          handleCheckboxToggle(currentItem.id, opt)
                        }
                      >
                        <span className="text-left">{opt}</span>
                        <input
                          type="checkbox"
                          checked={checked}
                          readOnly
                          className="w-5 h-5"
                        />
                      </label>
                    );
                  })}
                </div>

                <button
                  onClick={() => handleContinue()}
                  className={`mt-2 w-full py-3 rounded-lg font-semibold ${
                    checkboxState[currentItem.id] &&
                    checkboxState[currentItem.id].size > 0
                      ? "bg-blue-600 text-white"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
                  disabled={
                    !checkboxState[currentItem.id] ||
                    checkboxState[currentItem.id].size === 0
                  }
                >
                  Continue
                </button>
              </div>
            )}

            {currentItem.type === "scale" && (
              <div>
                <h2 className="text-2xl md:text-4xl font-semibold mb-6">
                  {currentItem.text}
                </h2>

                <div className="p-6 bg-[#edf3ff] border border-blue-400 rounded-lg mb-6">
                  <p className="italic mb-6 text-gray-700">
                    {currentItem.textbox}
                  </p>
                </div>
                <div className="flex gap-4 justify-center mb-6">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() =>
                        handleRadio(currentItem.id, String(n), true)
                      }
                      className="w-18 h-18 bg-[#f3f3f3] cursor-pointer hover:bg-blue-200 rounded-md flex items-center justify-center"
                      aria-label={`Rate ${n}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentItem.type === "transition" && (
              <div className="flex flex-col items-center text-center">
                 <div >
                <Image
                  src="/logo2.png"
                  alt="Logo"
                  width={200}
                  height={200}
                  className=" mb-4 text-blue-500 "
                />
              </div>
                <h2 className="text-2xl md:text-3xl font-semibold mb-3">
                  {currentItem.title}
                </h2>
                {currentItem.description && (
                  <p className="mb-6 whitespace-pre-line text-gray-700">
                    {currentItem.description}
                  </p>
                )}
                {currentItem.image && (
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="w-100 rounded-3xl h-100 md:w-150 md:h-150 mb-6"
                  />
                )}
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2">
                  <button
                    onClick={() => handleContinue(true)}
                    className="w-40  bg-blue-600 text-white py-3 rounded-lg font-semibold"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {currentItem.type === "content" && (
              <div className="flex flex-col items-center text-left">
                {currentItem.image && (
                  <img
                    src={currentItem.image}
                    alt={currentItem.title}
                    className="w-28 h-28 mb-4"
                  />
                )}
                {currentItem.title && (
                  <h3 className="text-xl font-bold mb-2">
                    {currentItem.title}
                  </h3>
                )}
                {currentItem.paragraphs?.map((p, i) => (
                  <p key={i} className="text-sm text-gray-700 mb-2 text-left">
                    {p}
                  </p>
                ))}
                <button
                  onClick={() => handleContinue(true)}
                  className="mt-4 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
                >
                  Continue
                </button>
              </div>
            )}

            {currentItem.type === "input" && (
              <div className="flex flex-col items-center">
                <h2 className="text-2xl font-bold mb-4">{currentItem.title}</h2>
                <input
                  placeholder={currentItem.placeholder || ""}
                  value={answers[currentItem.id] || ""}
                  onChange={(e) => setInput(currentItem.id, e.target.value)}
                  className="w-full border rounded-lg p-3 mb-4"
                  type={
                    currentItem.placeholder?.includes("@") ? "email" : "text"
                  }
                />
                {/* If this is the email input page we also show checkbox for consent per spec */}
                {currentItem.title.toLowerCase().includes("email") && (
                  <label className="flex items-center gap-2 mb-4">
                    <input
                      type="checkbox"
                      checked={!!answers[`${currentItem.id}-consent`]}
                      onChange={(e) =>
                        setAnswers((s) => ({
                          ...s,
                          [`${currentItem.id}-consent`]: e.target.checked,
                        }))
                      }
                    />
                    <span className="text-sm">
                      I agree to receive latest JobEscape news and updates via
                      email
                    </span>
                  </label>
                )}
                <button
                  onClick={() => handleContinue(true)}
                  className={`mt-2 w-full py-3 rounded-lg font-semibold ${
                    answers[currentItem.id]
                      ? "bg-blue-600 text-white"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
                  disabled={!answers[currentItem.id]}
                >
                  Continue
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
