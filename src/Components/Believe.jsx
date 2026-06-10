import React from "react";

function BelieveSection() {
  const people = [
    {
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300",
      className:
        "top-8 left-12 rotate-[-4deg]",
    },
    {
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300",
      className:
        "top-24 left-44 rotate-[2deg]",
    },
    {
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300",
      className:
        "bottom-24 left-4 rotate-[3deg]",
    },
    {
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300",
      className:
        "top-10 right-20 rotate-[2deg]",
    },
    {
      img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300",
      className:
        "top-32 right-6 rotate-[-2deg]",
    },
    {
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300",
      className:
        "bottom-20 right-44 rotate-[2deg]",
    },
  ];

  return (
    <section className="bg-[#f5f5f5] py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto relative min-h-[320px]">

        {/* Floating Images */}
        {people.map((person, index) => (
          <div
            key={index}
            className={`absolute hidden md:block ${person.className}`}
          >
            <img
              src={person.img}
              alt=""
              className="
                w-20
                h-20
                lg:w-24
                lg:h-24
                object-cover
                border-2
                border-yellow-400
                shadow-lg
                transition-all
                duration-300
                hover:scale-110
              "
            />
          </div>
        ))}

        {/* Center Content */}
        <div className="flex flex-col items-center justify-center text-center h-[320px]">
          <h2 className="text-4xl md:text-6xl font-light text-slate-500">
            What do
          </h2>

          <h3 className="text-4xl md:text-6xl font-bold text-slate-900 mt-2">
            We believe in?
          </h3>
        </div>

      </div>
    </section>
  );
}

export default BelieveSection;