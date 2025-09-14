"use client";

import { Search, User, PlayCircle, CreditCard, HelpCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function HelpCenterPage() {
  return (
    <main className="bg-white text-gray-900">
      <header className="flex justify-between bg-[#2664eb] items-center px-6 py-4 text-sm">
        <h1 className="font-semibold text-white">Jobescape Help Center</h1>
        <nav className="flex text-white items-center gap-6">
          <Link href="/terms/terms-conditions" className="hover:underline">
            Terms and conditions
          </Link>
          <Link href="/auth/login" className="hover:underline">
            Login
          </Link>
          <div className="flex items-center gap-1 cursor-pointer">
            <span>English</span>
            <span>▼</span>
          </div>
        </nav>
      </header>

      <section className="bg-gradient-to-b from-blue-600 to-blue-200 py-16 text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-6">
          Advices and answers from Jobescape Team 🚀
        </h2>
        <div className="max-w-2xl mx-auto relative">
          <input
            type="text"
            placeholder="Search for articles..."
            className="w-full rounded-full py-3 px-6 pl-12 text-gray-700 focus:outline-none shadow-md"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        {[
          {
            icon: <User className="w-8 h-8 text-blue-600" />,
            title: "Who we are?",
            desc: "Our mission.",
            authors: 1,
            articles: 3,
          },
          {
            icon: <PlayCircle className="w-8 h-8 text-blue-600" />,
            title: "Getting Started",
            desc: "Everything you need to get going.",
            authors: 1,
            articles: 4,
          },
          {
            icon: <CreditCard className="w-8 h-8 text-blue-600" />,
            title: "Subscription",
            desc: "Managing subscription plan.",
            authors: 3,
            articles: 5,
          },
          {
            icon: <User className="w-8 h-8 text-blue-600" />,
            title: "Account",
            desc: "Managing personal account details.",
            authors: 2,
            articles: 2,
          },
          {
            icon: <HelpCircle className="w-8 h-8 text-blue-600" />,
            title: "FAQs",
            desc: "Answers to frequently asked questions.",
            authors: 4,
            articles: 7,
          },
        ].map((cat, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
          >
            {cat.icon}
            <h3 className="font-semibold text-lg mt-4">{cat.title}</h3>
            <p className="text-gray-500 text-sm">{cat.desc}</p>
            <p className="text-xs text-gray-400 mt-3">
              {cat.authors} author{cat.authors > 1 ? "s" : ""} · {cat.articles}{" "}
              article{cat.articles > 1 ? "s" : ""}
            </p>
          </div>
        ))}
      </section>

      {/* Popular Articles */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-10">
          <h3 className="font-semibold text-lg mb-4">
            The most popular articles 🏆
          </h3>
          <ul className="space-y-3">
            {[
              "What Jobescape is?",
              "Registration",
              "Courses for beginners and advanced learners",
              "Structure and Tools",
              "How to get a Refund for your Jobescape Subscription?",
            ].map((item, i) => (
              <li
                key={i}
                className="flex justify-between text-gray-600 hover:text-blue-600 cursor-pointer"
              >
                {item}
                <span className="text-gray-400">›</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Need Help CTA */}
      <section className="max-w-5xl mx-auto px-6">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center shadow-sm">
          <h3 className="text-xl font-semibold mb-2">Need more help?</h3>
          <p className="text-gray-600 mb-6">
            Feel free to reach out to our team via the live messenger in the
            bottom-right corner! 🎧
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700">
            Start Your Path in Freelance!
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 text-white mt-16 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h4 className="font-semibold mb-4">Jobescape Help Center</h4>
          <div className="flex justify-center gap-6 mb-4 text-sm">
            <a href="#" className="hover:underline">
              Terms and Conditions
            </a>
            <a href="#" className="hover:underline">
              Subscription Terms
            </a>
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
          </div>
          <div className="flex justify-center gap-4 text-xl mb-4">
            <span>🌐</span>
            <span>🎥</span>
            <span>📱</span>
          </div>
          <p className="text-sm text-blue-100">We run on Intercom</p>
        </div>
      </footer>
    </main>
  );
}
