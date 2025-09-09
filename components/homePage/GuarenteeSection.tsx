import React from 'react'

const GuarenteeSection = () => {
  return (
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
  )
}

export default GuarenteeSection