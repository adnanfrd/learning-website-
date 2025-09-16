"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function SellingPage() {
  return (
    <div className="bg-white text-black">
      {/* 1. Header */}
      <header className="flex justify-between items-center px-6 py-3 shadow-sm border-b">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="Logo" width={32} height={32} />
          <span className="font-bold text-lg">Jobescape</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold">00:44</span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Get My Plan</button>
        </div>
      </header>

      {/* 2. Promo Banner */}
      <div className="bg-green-100 text-green-800 text-center py-2 text-sm font-medium">
        New promocode applied! <span className="font-bold">50% OFF</span>
      </div>

      {/* 3. Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-10 text-center">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Your Freelancing Plan is ready!</h1>

        <div className="grid grid-cols-2 gap-6 items-center">
          <div className="border rounded-2xl shadow-sm p-6">
            <Image src="/before.png" alt="Before" width={300} height={300} className="mx-auto" />
            <p className="mt-2 text-sm">Now</p>
          </div>
          <div className="border rounded-2xl shadow-sm p-6">
            <Image src="/after.png" alt="After" width={300} height={300} className="mx-auto" />
            <p className="mt-2 text-sm">Your Goal</p>
          </div>
        </div>
      </section>

      {/* 4. Personalized CTA */}
      <section className="bg-gray-50 py-10 px-6 text-center">
        <h2 className="text-xl font-bold mb-4">
          <span className="text-blue-600">adnan</span>, get your{" "}
          <span className="text-blue-600">Personalized Plan</span> now!
        </h2>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">Get My Plan</button>
      </section>

      {/* 5. Pricing Cards */}
      <section className="max-w-5xl mx-auto py-12 px-6 grid md:grid-cols-3 gap-6">
        {["1-month plan", "3-month plan", "1-year plan"].map((plan, idx) => (
          <div
            key={plan}
            className={`border rounded-2xl shadow-sm p-6 flex flex-col gap-4 text-center ${
              idx === 1 ? "border-blue-600 shadow-lg" : ""
            }`}
          >
            <h3 className="text-lg font-semibold">{plan}</h3>
            <p className="text-2xl font-bold">
              {idx === 0 ? "$0.35" : idx === 1 ? "$0.16" : "$0.12"}/day
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Choose</button>
          </div>
        ))}
      </section>

      {/* 6. Guarantee */}
      <section className="text-center text-sm text-gray-600 px-6 pb-10">
        <p>30-day Money-Back Guarantee</p>
      </section>

      {/* 7. Highlights */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">Highlight of your plan</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border rounded-2xl p-6 shadow-sm">Step-by-step guides</div>
          <div className="border rounded-2xl p-6 shadow-sm">Access to 20+ AI Tools</div>
        </div>
      </section>

      {/* 8. AI Tools */}
      <section className="text-center bg-gray-50 py-12 px-6">
        <h2 className="text-2xl font-bold mb-4">Get access to 20+ AI Tools in one place</h2>
        <p className="text-gray-600">
          Stop overpaying for tools, enjoy all-in-one AI tools in your plan.
        </p>
      </section>

      {/* 9. Testimonials */}
      <section className="max-w-5xl mx-auto py-12 px-6">
        <h2 className="text-2xl font-bold mb-6">Results that make us proud</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="border rounded-2xl shadow-sm p-6">
              <p className="text-sm">Testimonial {i} lorem ipsum...</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. FAQ (Custom Accordion) */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6">People often ask</h2>
        <details className="border rounded-lg p-4 mb-3">
          <summary className="cursor-pointer font-semibold">
            What happens after payment?
          </summary>
          <p className="mt-2 text-sm text-gray-600">
            You get instant access to your personalized plan and resources.
          </p>
        </details>
        <details className="border rounded-lg p-4">
          <summary className="cursor-pointer font-semibold">Can I cancel anytime?</summary>
          <p className="mt-2 text-sm text-gray-600">
            Yes, you can cancel anytime from your account settings.
          </p>
        </details>
      </section>

      {/* 11. Final Pricing */}
      <section className="bg-gray-50 py-12 px-6 text-center">
        <h2 className="text-2xl font-bold mb-6">Choose your plan</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {["1-month plan", "3-month plan", "1-year plan"].map((plan, idx) => (
            <div
              key={plan}
              className={`border rounded-2xl shadow-sm p-6 flex flex-col gap-4 text-center ${
                idx === 1 ? "border-blue-600 shadow-lg" : ""
              }`}
            >
              <h3 className="text-lg font-semibold">{plan}</h3>
              <p className="text-2xl font-bold">
                {idx === 0 ? "$0.35" : idx === 1 ? "$0.16" : "$0.12"}/day
              </p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Choose</button>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="text-center text-sm text-gray-600 py-6 border-t">
        <p>© 2025 Jobescape. All rights reserved.</p>
        <div className="flex gap-4 justify-center mt-2">
          <a href="#">Terms</a>·<a href="#">Privacy</a>
        </div>
      </footer>
    </div>
  );
}
