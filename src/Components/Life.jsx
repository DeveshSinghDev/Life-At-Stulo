import React, { useState } from "react";

const coreValues = [
    {
        id: "integrity",
        title: "Student-First,Always",
        description:
            "We build for the most ambitious collage students in India. Every decision starts and ends with what adds real value to their campus life.",
        imageUrl:
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200",
    },
    {
        id: "commitment",
        title: "Speed",
        description:
            "Speed over perfection. We believe in taking the leap, building momentum, and iterating on the fly. ",
        imageUrl:
            "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1200",
    },
    {
        id: "passion",
        title: "Ownership",
        description:
            "We don't do micromanagement. You get the freedom to experiment, make mistake, and own your successes.",
        imageUrl:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1200",
    },
    {
        id: "seamlessness",
        title: "Transparency",
        description:
            "Tranparency is our superpower. We share our wins, our losses, and our learnings with the community.",
        imageUrl:
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200",
    },
    {
        id: "speed",
        title: "Impact",
        description:
            "We care about creating genuine value and tangible opportunities for students, not just vanity matrics. ",
        imageUrl:
            "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=1200",
    },
];

function Life() {
    const [expandedId, setExpandedId] = useState("integrity");

   return (
  <section className="w-full bg-white py-16 lg:py-24 px-4 sm:px-6">
    <div className="max-w-[1500px] mx-auto">

      {/* Mobile + Tablet */}
      <div className="lg:hidden">
  <div className="text-center mb-10 px-2">
    <h2 className="text-4xl font-bold text-gray-800">
      Driven by{" "}
      <span className="text-purple-700">Impact.</span>
      <br />
      Led by{" "}
      <span className="text-purple-700">Students.</span>
    </h2>

    <p className="mt-4 text-gray-500">
      Our values aren't just words on a page — they're the blueprint
      for how we build, hustle, and redefine campus life in India.
    </p>
  </div>

  {/* Horizontal Scroll */}
  <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide">
    {coreValues.map((value) => (
      <div
        key={value.id}
        className="relative min-w-[82%] h-[440px] rounded-[28px] overflow-hidden snap-center flex-shrink-0"
      >
        <img
          src={value.imageUrl}
          alt={value.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

        <div className="absolute bottom-6 left-6 right-6 text-white">
          <h3 className="text-3xl font-semibold mb-3">
            {value.title}
          </h3>

          <p className="text-sm leading-relaxed text-white/90">
            {value.description}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>

      {/* Desktop */}
      <div className="hidden xl:flex items-center gap-16">

        {/* Left Content */}
        <div className="w-[28%] max-w-sm shrink-0">

          <h2 className="text-[58px] leading-[1.08] font-light text-slate-800">
            Driven by{" "}
            <span className="font-semibold text-purple-700">
              Impact.
            </span>
            <br />
            Led by{" "}
            <span className="font-semibold text-purple-700">
              Students.
            </span>
          </h2>

          <p className="mt-10 text-gray-500 text-xl leading-relaxed">
            Our values aren't just words on a page — they're the blueprint
            for how we build, hustle, and redefine campus life in India.
          </p>

        </div>

        {/* Accordion */}
        <div className="flex-1 h-[650px] flex gap-5">

          {coreValues.map((value) => {
            const isExpanded = expandedId === value.id;

            return (
              <div
                key={value.id}
                onMouseEnter={() => setExpandedId(value.id)}
                className="relative overflow-hidden rounded-[30px] cursor-pointer transition-[flex] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  flex: isExpanded ? "5" : "0.7",
                }}
              >
                <img
                  src={value.imageUrl}
                  alt={value.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/20 to-black/90" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">

                  <h2
                    className={`text-white font-light origin-left whitespace-nowrap transition-all duration-700 ${
                      isExpanded
                        ? "text-5xl rotate-0 mb-5 translate-y-0"
                        : "text-4xl -rotate-90 -translate-x-2 -translate-y-10"
                    }`}
                  >
                    {value.title}
                  </h2>

                  <div
                    className={`overflow-hidden transition-all duration-700 delay-150 ${
                      isExpanded
                        ? "opacity-100 translate-x-0 max-h-[300px]"
                        : "opacity-0 translate-x-20 max-h-0"
                    }`}
                  >
                    <p className="max-w-lg text-lg leading-relaxed text-white/90">
                      {value.description}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}

        </div>

      </div>

    </div>
  </section>

    );
}

export default Life;