"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    quote: "This platform helped me to get a job in my dream company. I was stressed about not getting a career opportunity after my graduation. One prediction from Vinod Kumar Joshi ji gave me a ray of hope and within a few months, I had a job offer in hand. Thank you so much Jai Satyguru Jyotish for helping me out.",
    author: "Amar Thakur",
    location: "Pune · India",
    rating: 5,
    tag: "Career Guidance",
  },
  {
    id: 2,
    quote: "I was extremely anxious regarding compatibility before my wedding. Consulting Jai Satyguru Jyotish's verified Vedic astrologers gave me sheer clarity without superstitions. The Kundli Milan remedies solved our family misunderstandings completely.",
    author: "Neha Singhal",
    location: "Hyderabad · India",
    rating: 5,
    tag: "Kundli Matching",
  },
  {
    id: 3,
    quote: "Jai Satyguru Jyotish's 24x7 availability is a blessing. During a severe business crisis late at night, I consulted Jayesh ji. His guidance on planetary transits helped me pause a risky partnership and save millions.",
    author: "Vikramaditya Roy",
    location: "Bangalore · India",
    rating: 5,
    tag: "Business & Wealth",
  },
  {
    id: 4,
    quote: "Very accurate tarot and psychic readings! Tarot Vaishnavi caught details about my situation that no stranger could have guessed. First chat was free and now I consult her every month.",
    author: "Sneha Kapur",
    location: "Mumbai · India",
    rating: 5,
    tag: "Tarot & Psychic",
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const current = REVIEWS[currentIndex];

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-amber-700 font-bold block mb-2">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-slate-900 font-bold">
            Real people. Real reviews.
          </h2>
          
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-slate-600">
            <div className="flex items-center gap-1 text-amber-500">
              <span className="text-xl font-bold text-slate-900">4.7</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
            <span>· Based on <strong className="text-slate-900">19L+ verified reviews</strong></span>
          </div>

          <p className="text-xs text-slate-500 mt-2">
            Join millions of satisfied users who trust Jai Satyguru Jyotish for accurate predictions and life guidance.
          </p>
        </div>

        {/* Featured Testimonial Card */}
        <div className="relative max-w-3xl mx-auto bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-lg">
          <Quote className="w-12 h-12 text-amber-400/20 absolute top-6 right-6" />

          <div className="flex items-center gap-1 text-amber-500 mb-4">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800">
              {current.tag}
            </span>
          </div>

          <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal italic mb-8">
            &ldquo;{current.quote}&rdquo;
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <div>
              <h4 className="font-serif text-base sm:text-lg font-bold text-slate-900 flex items-center gap-1.5">
                <span>{current.author}</span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </h4>
              <p className="text-xs text-slate-500">{current.location}</p>
            </div>

            {/* Slider Navigation Controls */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 mr-2 font-mono">
                {currentIndex + 1} / {REVIEWS.length}
              </span>
              <button
                onClick={prevReview}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition-all active:scale-95 flex items-center justify-center shadow-sm"
                title="Previous Review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextReview}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 transition-all active:scale-95 flex items-center justify-center shadow-sm"
                title="Next Review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured On Badges */}
        <div className="mt-14 text-center">
          <span className="text-[11px] uppercase tracking-widest text-slate-400 block mb-4 font-semibold">
            As Seen & Featured On
          </span>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-14 opacity-70 text-xs sm:text-sm font-bold tracking-wider text-slate-500">
            <span>TIMES OF INDIA</span>
            <span>HINDUSTAN TIMES</span>
            <span>ECONOMIC TIMES</span>
            <span>INDIA TODAY</span>
            <span>FORBES INDIA</span>
          </div>
        </div>

      </div>
    </section>
  );
}
