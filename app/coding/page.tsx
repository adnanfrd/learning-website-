"use client";

import { motion } from "framer-motion";
import { Star, Sparkles, Users, CheckCircle2 } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function LandingPage() {
  return (
    <main className="bg-gradient-to-b from-blue-600 to-indigo-700 text-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold leading-tight mb-6"
        >
          Code with AI <span className="text-yellow-300">Made Simple</span>
        </motion.h1>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-blue-100"
        >
          Don’t fear coding. Build apps faster with AI as your co-pilot.  
          Perfect for beginners and non-coders.
        </motion.p>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex justify-center"
        >
          <button className="px-8 py-4 text-lg bg-yellow-400 text-black hover:bg-yellow-300 rounded-full shadow-lg">
            Start Learning Free
          </button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-10 text-center">
        {[
          {
            icon: <Sparkles className="w-10 h-10 text-yellow-300 mx-auto" />,
            title: "AI Co-Pilot",
            desc: "Learn coding step by step with AI guiding you along the way.",
          },
          {
            icon: <Users className="w-10 h-10 text-pink-300 mx-auto" />,
            title: "For Beginners",
            desc: "No coding experience needed. Start with simple projects.",
          },
          {
            icon: <CheckCircle2 className="w-10 h-10 text-green-300 mx-auto" />,
            title: "No-Code & Low-Code",
            desc: "Use powerful AI-driven tools to build apps without heavy coding.",
          },
        ].map((f, i) => (
          <motion.div
            key={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="bg-white/10 rounded-2xl p-8 shadow-lg hover:scale-105 transition"
          >
            {f.icon}
            <h3 className="text-xl font-semibold mt-4 mb-2">{f.title}</h3>
            <p className="text-blue-100">{f.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Testimonials Section */}
      <section className="bg-white text-black py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            What Beginners Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "I built my first app without writing a single line of code. The AI walked me through everything!",
                name: "Sarah M.",
              },
              {
                quote:
                  "As someone scared of coding, this made it fun and easy. I feel empowered now.",
                name: "James L.",
              },
              {
                quote:
                  "Finally, a way to create apps without the stress of traditional coding.",
                name: "Emily R.",
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-100 rounded-xl p-6 shadow-md"
              >
                <p className="text-gray-700 italic mb-4">“{t.quote}”</p>
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  <span className="font-semibold">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-12">Simple Pricing</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              tier: "Starter",
              price: "$0",
              features: ["3 Lessons", "Community Access", "Basic AI Tools"],
            },
            {
              tier: "Pro",
              price: "$29/mo",
              features: [
                "Full Lessons Library",
                "AI Co-Pilot Support",
                "Project Templates",
              ],
            },
            {
              tier: "Premium",
              price: "$59/mo",
              features: [
                "1:1 Mentorship",
                "Exclusive AI Tools",
                "Priority Support",
              ],
            },
          ].map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 rounded-2xl p-8 shadow-lg border border-white/20"
            >
              <h3 className="text-xl font-semibold mb-4">{p.tier}</h3>
              <p className="text-4xl font-bold mb-6">{p.price}</p>
              <ul className="text-left space-y-2">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center space-x-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 px-6 py-3 bg-yellow-400 text-black rounded-full hover:bg-yellow-300">
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-yellow-400 text-black py-20 text-center">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-6"
        >
          Ready to Build Your First App?
        </motion.h2>
        <p className="text-lg mb-8">
          Join thousands of beginners turning ideas into apps with AI co-pilot.
        </p>
        <button className="px-8 py-4 bg-black text-white rounded-full hover:bg-gray-800">
          Start for Free
        </button>
      </section>
    </main>
  );
}
