"use client";

import { motion } from "framer-motion";
import { Megaphone, BarChart3, Globe, PenTool, Users, Star } from "lucide-react";

export default function MarketingWithAI() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-600 via-blue-500 to-yellow-400 text-white">
      {/* Hero Section */}
      <section className="text-center py-24 px-6 max-w-4xl mx-auto">
        <motion.h1
          className="text-5xl md:text-6xl font-bold mb-6"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Marketing with AI 
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Beat content burnout and scale your marketing with AI-powered tools for
          copywriting, SEO, and geo-targeted campaigns.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-yellow-300"
        >
          Get Started Free
        </motion.button>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 px-6 py-20 max-w-6xl mx-auto">
        {[
          {
            icon: PenTool,
            title: "AI Copywriting",
            text: "Generate high-converting ad copy, blogs, and emails in minutes.",
          },
          {
            icon: BarChart3,
            title: "SEO Optimization",
            text: "Rank higher with AI-driven keyword research and content suggestions.",
          },
          {
            icon: Globe,
            title: "Geo-Targeted Marketing",
            text: "Personalize campaigns to specific regions and languages instantly.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-white/10 rounded-2xl p-6 shadow-lg text-center"
          >
            <item.icon className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
            <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
            <p className="text-white/80">{item.text}</p>
          </motion.div>
        ))}
      </section>

      {/* Testimonials */}
      <section className="bg-blue-700/60 py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Loved by Marketers
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Sarah M.",
              text: "As a copywriter, AI helps me save hours per week and keeps my creativity flowing.",
            },
            {
              name: "James T.",
              text: "Our SEO rankings improved within weeks thanks to AI optimization.",
            },
            {
              name: "Lena R.",
              text: "Managing multiple campaigns has never been this easy and efficient.",
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/10 p-6 rounded-2xl shadow-lg"
            >
              <Users className="w-10 h-10 text-yellow-300 mb-4" />
              <p className="mb-4 text-white/90 italic">“{t.text}”</p>
              <p className="font-bold">{t.name}</p>
              <div className="flex justify-center mt-2">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-5 h-5 text-yellow-300 fill-yellow-300"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">Simple Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              plan: "Starter",
              price: "$19/mo",
              features: ["AI Copywriter", "Basic SEO Tools", "Email Support"],
            },
            {
              plan: "Pro",
              price: "$49/mo",
              features: [
                "Everything in Starter",
                "Advanced SEO",
                "Geo-Targeted Ads",
              ],
            },
            {
              plan: "Enterprise",
              price: "$99/mo",
              features: ["All Features", "Priority Support", "Team Access"],
            },
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-blue-800/70 rounded-2xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4">{p.plan}</h3>
              <p className="text-4xl font-extrabold mb-6 text-yellow-300">
                {p.price}
              </p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f, idx) => (
                  <li key={idx} className="text-white/80">
                    ✔ {f}
                  </li>
                ))}
              </ul>
              <button className="bg-yellow-400 text-black font-semibold px-6 py-2 rounded-full hover:bg-yellow-300">
                Choose {p.plan}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center py-20 bg-yellow-400 text-black">
        <motion.h2
          className="text-4xl font-bold mb-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          Ready to End Content Burnout?
        </motion.h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          className="bg-black text-white font-bold px-10 py-4 rounded-full shadow-lg hover:bg-gray-800"
        >
          Start Your Free Trial
        </motion.button>
      </section>
    </main>
  );
}
