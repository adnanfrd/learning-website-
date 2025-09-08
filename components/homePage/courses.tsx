import React from "react";
import Image from "next/image";

const courses = [
  {
    title: "Freelance Copywriter",
    modules: "5 modules",
    lessons: "45 lessons",
    hours: "15 learning hours",
    description:
      "Master persuasive writing that sells—from attention grabbing headlines to landing pages, ad copy, and email sequences. Learn the psychology of buying, proven copy formulas, and how to freelance with confidence using AI tools.",
    image: "/copywriter-illustration.png",
  },
  {
    title: "Media Buyer/Facebook Ads Manager",
    modules: "6 modules",
    lessons: "48 lessons",
    hours: "16 learning hours",
    description:
      "Learn how to launch, scale, and optimize Facebook & Instagram ad campaigns that convert. This track is ideal for those who want to freelance with e-commerce brands, coaches, or digital products.",
    image: "/ads-illustration.png",
  },
  {
    title: "Social Media Manager",
    modules: "6 modules",
    lessons: "46 lessons",
    hours: "13 learning hours",
    description:
      "Learn how to grow and manage social media accounts like a pro. From content creation to scheduling, analytics, and trendspotting—you will master Instagram, TikTok, and other platforms. Plus discover how to go viral and turn views into real income.",
    image: "/social-media-illustration.png",
  },
  {
    title: "AI Powered Problem Solver",
    modules: "6 modules",
    lessons: "48 lessons",
    hours: "16 learning hours",
    description:
      "As a freelancer, you will leverage powerful tools like ChatGPT, Midjourney, and Make.com to deliver high-impact services—from content generation to automation and digital productivity. You will learn how to create visuals, write faster and build bots.",
    image: "/ai-problem-solver-illustration.png",
  },
];

const Courses = () => {
  return (
    <section id="courses" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Courses
        </h2>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex justify-between items-start relative overflow-hidden"
            >
              {/* Left Content */}
              <div className="max-w-lg">
                <span className="inline-block text-xs font-medium text-white bg-blue-600 px-3 py-1 rounded-md mb-3">
                  Course
                </span>
                <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
                <div className="text-sm text-gray-500 mb-3 flex gap-4">
                  <span>{course.modules}</span>
                  <span>{course.lessons}</span>
                  <span>{course.hours}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {course.description}
                </p>
              </div>

              {/* Right Illustration */}
              <div className="ml-4 flex-shrink-0">
                <Image
                  src={course.image}
                  alt={course.title}
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
