"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

type Review = {
  id: number;
  name: string;
  country: string;
  date: string;
  profileImg?: string;
  rating: number;
  title: string;
  text: string;
  categories: string[];
};

const reviews: Review[] = [
  {
    id: 1,
    name: "Francisco Baez",
    country: "US",
    date: "Feb 11, 2025",
    rating: 5,
    title: "JobEscape is a transformative platform…",
    text: "JobEscape is a transformative platform for anyone looking to break free from the traditional 9-to-5 grind...",
    categories: ["ethics", "app", "value for money"],
  },
  {
    id: 2,
    name: "Benjamin Willie",
    country: "PG",
    date: "Nov 13, 2024",
    profileImg: "/reviews/benjamin.jpg",
    rating: 5,
    title: "I have sign up for this platform…",
    text: "I have sign up for this platform because I am very interested in affiliate marketing.",
    categories: ["recommendation", "user experience"],
  },
  {
    id: 3,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },
    {
    id: 4,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },
    {
    id: 5,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },
  {
    id: 6,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },
    {
    id: 7,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },
    {
    id: 8,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },
    {
    id: 9,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },
    {
    id: 10,
    name: "Bibek Roka",
    country: "JP",
    date: "Nov 12, 2024",
    rating: 5,
    title: "I didn’t know much better i want to…",
    text: "I didn’t know much better i want to know it and want this job. Thank you! 🙂",
    categories: ["technology", "service"],
  },

];

const categories = [
  "value for money",
  "instructions",
  "ethics",
  "app",
  "recommendation",
  "artificial intelligence",
  "user experience",
  "technology",
  "location",
  "website",
  "service",
];

export default function ReviewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const reviewsPerPage = 10;

  const filteredReviews = selectedCategory
    ? reviews.filter((r) => r.categories.includes(selectedCategory))
    : reviews;

  const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);
  const startIndex = (currentPage - 1) * reviewsPerPage;
  const currentReviews = filteredReviews.slice(
    startIndex,
    startIndex + reviewsPerPage
  );

  return (
    <section className="py-16 bg-white">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold">
          Over <span className="bg-black text-white px-3 py-1 rounded-full">3000+</span> Reviews
        </h2>
        <p className="mt-3 text-gray-600">
          Our users’ experiences and insights demonstrate the value and effectiveness of the Personal Plan
        </p>
      </div>

      {/* Categories */}
      <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-2 mt-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              setSelectedCategory(selectedCategory === cat ? null : cat)
            }
            className={`px-4 py-2 rounded-full border text-sm ${
              selectedCategory === cat
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Reviews */}
      <div className="max-w-4xl mx-auto mt-10 space-y-8">
        {currentReviews.map((review) => (
          <div
            key={review.id}
            className="border-b pb-6 last:border-none"
          >
            <div className="flex items-center gap-3">
              {review.profileImg ? (
                <Image
                  src={review.profileImg}
                  alt={review.name}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold">
                  {review.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="font-semibold">{review.name}</p>
                <p className="text-xs text-gray-500">{review.country} • {review.date}</p>
              </div>
            </div>

            <div className="flex mt-2 text-yellow-500">
              {Array.from({ length: review.rating }).map((_, i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
              ))}
            </div>

            <h3 className="font-semibold mt-2">{review.title}</h3>
            <p className="text-gray-700 mt-1">{review.text}</p>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-8 gap-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-2 border rounded disabled:opacity-50"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-2 border rounded disabled:opacity-50"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </section>
  );
}
