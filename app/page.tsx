import Courses from "@/components/homePage/courses";
import FAQ from "@/components/homePage/FAQ";
import FitForYouCarousel from "@/components/homePage/FitForYouCarousel";
import HowItWorks from "@/components/homePage/owItWorks";
import QuizCTA from "@/components/homePage/quickCTA";
import QuizSection from "@/components/homePage/QuizSection";
import QuizSectiontwo from "@/components/homePage/QuizSectiontwo";
import SocialProof from "@/components/homePage/SocialProof";
import { Star, Users } from "lucide-react";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
    {/* hero section */}
      <section
      className="relative px-6 py-16 max-w-7xl mx-auto bg-white overflow-hidden"
      style={{
        backgroundImage: "url('/d1slyWNLomUm7eU304IY5rDDr8.svg')",
        backgroundRepeat: "repeat",
        backgroundSize: "auto",
      }}
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold leading-tight mb-6">
            Start Earning as an{" "}
            <span className="text-orange-500 italic">AI-Powered</span> Freelancer
          </h1>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            We will teach you how to build AI agents that handle business tasks
            like writing, content creation, and automation without any
            experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md px-6 py-3 flex items-center justify-center">
              Get Your Freelancing Plan
              <span className="ml-2">→</span>
            </button>
            <p className="text-sm text-gray-500 self-center">
              Take the FREE quiz to get a personalized learning plan to earn
              from home!
            </p>
          </div>
        </div>

        <div className="relative">
          <Image
            src="/hero-professionals-laptops.avif"
            alt="Two freelancers with laptops"
            width={500}
            height={500}
            className="rounded-2xl"
          />
          <div className="absolute bottom-4 left-4 bg-white rounded-full px-4 py-2 shadow-md flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="font-semibold">80k Users</span>
          </div>
          <div className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-2 shadow-md flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <span className="font-semibold">4.5 Trustpilot</span>
          </div>
        </div>
      </div>
    </section>
    {/* guarantee setion */}
      <section className="relative py-20 bg-white text-center overflow-hidden">
      {/* Background Swirls */}
      <svg
        className="absolute top-0 left-0 w-full h-full -z-10"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0,160 C180,250 320,50 600,200 S1000,300 1440,120"
          fill="none"
          stroke="#f3f4f6"
          strokeWidth="2"
          opacity="0.5"
        />
        <path
          d="M0,300 C250,100 600,300 900,150 S1300,50 1440,250"
          fill="none"
          stroke="#f3f4f6"
          strokeWidth="2"
          opacity="0.5"
        />
      </svg>

      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 flex justify-center items-center gap-2">
        <span>Earn or</span>
        <span className="bg-black text-white px-4 py-1 rounded-full -rotate-2 inline-block">
          Get Your Money Back
        </span>
      </h2>

      {/* Paragraph */}
      <p className="max-w-2xl mx-auto text-gray-500 text-lg leading-relaxed">
        We teach a real skill — you will learn to build AI agents that help
        businesses: write copy, automate workflows, and create content. If you
        do not land a client and earn within 3 months — we will give you your
        money back.
      </p>
    </section>
    {/* what you get section */}
      <section className="bg-blue-600 rounded-3xl py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <Image
            src="/whatwomen.avif" // replace with your image
            alt="Woman learning with laptop"
            width={400}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Right Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center md:text-left mb-10">
            But What You Get
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-xl p-5 shadow-md">
              <div className="text-sm text-gray-600 mb-2">
                Your learning progress
              </div>
              <div className="text-gray-800 font-medium mb-2">
                12 lessons complete, you’re on a good pace!
              </div>
              <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 w-2/3"></div>
              </div>
              <p className="mt-4 text-sm text-gray-600">
                A Personalized Learning Plan <br />
                Learn at your own pace—focused on what suits you best: writing,
                marketing or automation
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl p-5 shadow-md">
              <div className="flex space-x-2 mb-4">
                <span className="bg-pink-500 text-white p-2 rounded-lg">📁</span>
                <span className="bg-green-500 text-white p-2 rounded-lg">💬</span>
                <span className="bg-purple-500 text-white p-2 rounded-lg">✉️</span>
                <span className="bg-yellow-500 text-white p-2 rounded-lg">📎</span>
              </div>
              <div className="font-semibold text-gray-800 mb-2">
                Access to AI Assistants
              </div>
              <p className="text-sm text-gray-600">
                30+ top tools and GPT-powered bots at your fingertips—to speed up
                your work and handle 80% of the routine.
              </p>
            </div>

            {/* Card 3 - Full Width */}
            <div className="bg-white rounded-xl p-5 shadow-md sm:col-span-2">
              <div className="mb-4">
                <Image
                  src="/flow_img.avif" // replace with your example template screenshot
                  alt="Template example"
                  width={600}
                  height={200}
                  className="rounded-md"
                />
              </div>
              <div className="font-semibold text-gray-800 mb-2">
                Step by Step Guides and Templates
              </div>
              <p className="text-sm text-gray-600">
                No empty theory. You get ready-to-use examples, checklists, and
                templates to apply right away.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* courses section */}
    <Courses/>
    {/* quick cta section */}
    <QuizCTA/>
    {/* how it Works */}
    <HowItWorks/>
    {/* fit carousel */}
    <FitForYouCarousel/>
    {/* quiz section */}
    <QuizSection/>
    {/* social proof */}
    <SocialProof/>
    {/* faq */}
    <FAQ/>
    {/* quiz section two */}
    <QuizSectiontwo/>
    </>
  )
}