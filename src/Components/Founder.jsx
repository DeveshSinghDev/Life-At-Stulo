import React from "react";
import Jai from "../assets/jai.png";

function FounderSection() {
  return (
    <section className="w-full bg-white px-4 flex items-center justify-center min-h-[600px]">
      <div className="w-full max-w-5xl mx-auto">
        <div
          className="
            relative
            bg-[#FCF6E8]
            border
            border-[#F1C44B]
            rounded-[24px]
            flex
            flex-col
            md:flex-row
            items-center
            md:items-end
            gap-6
            p-8
            md:pb-0
            md:pr-12
            md:pl-0
            mt-24
          "
        >
          {/* Left Side: Image Container */}
          <div className="relative w-full md:w-[35%] flex justify-center items-end self-end">
            
            {/* The Custom Paint Brush Splash effect behind the image */}
            <div
              className="
                absolute 
                bottom-0 
                left-2 
                md:left-4 
                w-[90%] 
                h-[85%] 
                bg-no-repeat 
                bg-contain 
                bg-bottom 
                opacity-95 
                z-0
              "
              style={{
                backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><path fill='%23F1C44B' d='M15,45 Q30,15 65,25 T95,60 Q80,95 40,90 T15,45 Z' /></svg>")`
              }}
            />

            {/* Founder Image - Using precise negative margin to pop the head out of the top */}
            <img
              src={Jai}
              alt="Founder"
              className="
                relative
                z-10
                h-[280px]
                sm:h-[320px]
                md:h-[390px]
                object-contain
                object-bottom
                -mt-24
                md:-mt-28
                drop-shadow-sm
              "
            />
          </div>

          {/* Right Side: Text Content Box */}
          <div className="w-full md:w-[65%] z-10 pb-8 md:pt-8">
            
            {/* Title Block */}
            <h2 className="text-2xl md:text-[1.75rem] font-medium text-[#2D3748] tracking-tight">
              <span className="font-bold text-[#1A202C]">Jai Sharma,</span>
              <span className="font-normal text-[#4A5568] ml-2">
                (Founder & CEO)
              </span>
            </h2>

            {/* Bio Body Paragraphs */}
            <div className="mt-5 space-y-4 text-[#4A5568] text-[0.95rem] md:text-[1rem] leading-relaxed font-normal">
              <p className="mb-6">
    Jai built Stulo because he lived the problem — a college student
    watching brands guess at Gen Z while campuses were full of untapped
    energy.
  </p>

  <p className="mb-6">
    He created Stulo to close that gap: giving students real opportunities
    and giving brands real access.
  </p>

  <p>
    No fluff. Just a platform built by someone who actually went to college
    in India and knew it could be so much more.
  </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default FounderSection;