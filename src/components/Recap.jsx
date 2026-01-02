"use client";

import AnimatedCounter from './AnimatedCounter';

export default function EmergeRecap() {
  const images = [
    "/recap/r1.webp",
    "/recap/r2.webp",
    "/recap/r3.webp",
    "/recap/r1.webp",
    "/recap/r2.webp",
    "/recap/r3.webp",
    "/recap/r1.webp",
  ];

  const doubledImages = [...images, ...images];

  const metrics = [
    { number: 50000, label: "Attendees" },
    { number: 500, label: "Startups" },
    { number: 200, label: "Stalls" },
    { number: 100, label: "Investors" },
  ];

  const testimonials = [
    {
      quote: "EMERGEwas a powerful platform that brought industry and innovation together. It enabled meaningful collaboration between real estate leaders and startups, driving smarter and more sustainable solutions for Mangalore’s future.",
      author: "Mr. Vinod A. R. Pinto",
      role: "President, CREDAI Mangalore"
    },
    {
      quote: "EMERGE is a forward-thinking platform that brings innovation closer to real societal impact. By encouraging health-tech and deep-tech solutions alongside industry collaboration, Emerge empowers startups to build technologies that improve lives and shape smarter, more inclusive cities.",
      author: "Dr. Vishal Rao ",
      role: "Director – Head & Neck Oncology, HCG Cancer Centre"
    },
    {
      quote: "EMERGE Startup Festival is a powerful platform that encourages innovation-driven thinking and real-world problem solving. By bringing together startups, students, and industry leaders, Emerge creates meaningful dialogue and collaboration that accelerates technology-led growth and entrepreneurial confidence.",
      author: "Dr. Shivakiran Makam",
      role: "Inventor | Researcher | Innovation Evangelist"
    },
    {
      quote: "EMERGE  was an inspiring and enriching experience for participants. It offered direct exposure to startups, mentors, and industry leaders, creating meaningful learning beyond classrooms. The energy, collaboration, and opportunities at Emerge truly encouraged us to think bigger and innovate with purpose.",
      author: "Participants",
      role: ""
    }
  ];

  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-white text-black">
      <h2 className="text-center text-4xl md:text-5xl font-orbitron font-bold text-[#12A2FB] tracking-wide">
        EMERGE 2025 RECAP
      </h2>

      <p className="text-center mt-6 text-lg max-w-3xl mx-auto pb-8 text-[#004E98] px-4">
        Glimpses from last year's EMERGE, capturing the energy, spirit,
        and unforgettable moments that made the event a huge success.
      </p>

      {/* Highlight Metrics */}
      <div className="max-w-6xl mx-auto px-4 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-[#12A2FB] to-[#0E8BD9] rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:scale-105 transform"
            >
              <h3 className="text-3xl md:text-4xl font-bold font-orbitron text-white mb-2">
                <AnimatedCounter end={metric.number} duration={2500} />
              </h3>
              <p className="text-white/90 font-semibold text-sm md:text-base">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Slider */}
      <div className="hidden lg:block overflow-hidden w-full mb-12">
        <div className="flex slider-track w-full">
          {doubledImages.map((src, i) => (
            <div
              key={i}
              className="w-1/4 shrink-0 flex justify-center px-4"
            >
              <img
                src={src}
                alt="recap"
                className="rounded-xl w-full h-auto"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tablet Slider */}
      <div className="hidden md:block lg:hidden overflow-hidden w-full mb-12">
        <div className="flex slider-track-tablet w-full">
          {doubledImages.map((src, i) => (
            <div
              key={i}
              className="w-1/2 shrink-0 flex justify-center px-3"
            >
              <img
                src={src}
                alt="recap"
                className="rounded-xl w-full h-auto"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Slider - Fixed to show multiple images */}
      <div className="block md:hidden overflow-hidden w-full mb-12">
        <div className="flex slider-track-mobile w-full">
          {doubledImages.map((src, i) => (
            <div
              key={i}
              className="w-[85%] shrink-0 flex justify-center px-2"
            >
              <img
                src={src}
                alt="recap"
                className="rounded-xl w-full h-auto"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="w-full">
        <h3 className="text-center text-2xl md:text-3xl font-bold text-[#12A2FB] mb-8 font-orbitron">
          What Attendees Say
        </h3>
        <div className="overflow-hidden w-full">
          <div className="flex testimonial-slider w-full">
            {doubledTestimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="w-[90%] md:w-[45%] lg:w-[30%] shrink-0 flex justify-center px-4"
              >
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all border border-blue-100 h-full">
                  <div className="mb-4">
                    <svg className="w-10 h-10 text-[#12A2FB] opacity-50" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-bold text-[#12A2FB]">{testimonial.author}</p>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Desktop: Smooth infinite horizontal scroll */
        @keyframes slideInfinite {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .slider-track {
          animation: slideInfinite 25s linear infinite;
        }

        /* Tablet: Slightly faster animation */
        .slider-track-tablet {
          animation: slideInfinite 20s linear infinite;
        }

        /* Mobile: Adjusted for better visibility */
        .slider-track-mobile {
          animation: slideInfinite 18s linear infinite;
        }

        /* Pause animation on hover */
        .slider-track:hover,
        .slider-track-tablet:hover,
        .slider-track-mobile:hover {
          animation-play-state: paused;
        }

        /* Testimonial slider: Slow scroll right to left */
        .testimonial-slider {
          animation: slideInfinite 40s linear infinite;
        }

        .testimonial-slider:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}