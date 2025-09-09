import Image from 'next/image'
import React from 'react'

const GetSection = () => {
  return (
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
  )
}

export default GetSection