function Stories() {
  const stories = [
    {
      name: "Sarvesh Katkar",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43?w=300",
      quote:
        "Working at Stulo gives you the freedom to truly own your impact. I started by managing small feature rollouts, and within months I was taking charge of core product initiatives. The speed at which we ship and learn here is incredible. It's the perfect place for builders who want to move fast.",
    },
    {
      name: "Aarav Jain",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300",
      quote:
        "The best part about being on the team is the culture of extreme ownership. You're not just executing tasks; you're given the autonomy to shape the company's trajectory. I've learned more about scaling a business and driving growth here in a few months than I would have in years elsewhere.",
    },
    {
      name: "Paras Swami",
      image:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300",
      quote:
        "What sets Stulo apart is the community. You are surrounded by the smartest, most driven students in the country. We are building something that actually solves real problems on campus, and that's incredibly empowering.",
    },
  ];

  return (
    <section className="py-20 px-4 bg-[#faf7f7]">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <h2 className="text-center text-4xl md:text-5xl font-medium text-slate-900 mb-16">
          Stories that{" "}
          <span className="text-purple-600 font-semibold">
            inspire
          </span>
        </h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <div
              key={index}
              className="
                relative
                bg-white
                rounded-[22px]
                p-8
                shadow-sm
                hover:shadow-xl
                transition-all
                duration-300
                hover:-translate-y-2
              "
            >
              {/* Quote Icon */}
              <div className="text-[70px] leading-none text-gray-100 font-serif absolute top-4 left-6">
                "
              </div>

              {/* Profile */}
              <div className="flex justify-end mb-6">
                <img
                  src={story.image}
                  alt={story.name}
                  className="
                    w-16
                    h-16
                    rounded-full
                    object-cover
                    border-2
                    border-white
                    shadow-md
                  "
                />
              </div>

              {/* Quote */}
              <p className="text-gray-600 leading-8 text-[15px] relative z-10">
                "{story.quote}"
              </p>

              {/* Name */}
              <h4 className="mt-8 font-bold text-slate-900">
                {story.name}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stories;