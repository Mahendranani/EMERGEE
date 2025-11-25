"use client";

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

  return (
    <section className="py-20 bg-white text-black">
      <h2 className="text-center text-4xl md:text-5xl font-orbitron font-bold text-[#12A2FB] tracking-wide">
        EMERGE RECAP
      </h2>

      <p className="text-center mt-6 text-lg max-w-3xl mx-auto pb-12 text-[#004E98] px-4">
        Glimpses from last year&apos;s EMERGE, capturing the energy, spirit,
        and unforgettable moments that made the event a huge success.
      </p>

      {/* Desktop Slider */}
      <div className="hidden lg:block overflow-hidden w-full">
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
      <div className="hidden md:block lg:hidden overflow-hidden w-full">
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

      {/* Mobile Slider */}
      <div className="block md:hidden overflow-hidden w-full">
        <div className="flex slider-track-mobile w-full">
          {doubledImages.map((src, i) => (
            <div
              key={i}
              className="w-full shrink-0 flex justify-center px-2"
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

        /* Mobile: Faster animation for smaller screens */
        .slider-track-mobile {
          animation: slideInfinite 15s linear infinite;
        }

        /* Pause animation on hover */
        .slider-track:hover,
        .slider-track-tablet:hover,
        .slider-track-mobile:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}