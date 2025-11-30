import { useState, useEffect } from "react";

export default function MeetOurTeam() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [slidesToShow, setSlidesToShow] = useState(3);

  // Team members data - add more members here as needed
  const teamMembers = [
    {
      id: 1,
      name: "Vishwas U S",
      title: "Director - Section Infin-8 Foundation",
      description:
        "Professional Businessmen with 20+ years of experience in Business, Operations & Finance",
      image: "/team/t1.webp",
    },
    {
      id: 2,
      name: "Dr. (Inv) Prof Vishal U S Rao",
      title: "Principal Scientific Advisor (GoI) - Member ",
      description:
        "Head & Neck Surgeon, Aum Voice Prosthesis Inventor, Innovator, TEDx Speaker",
      image: "/team/t2.webp",
    },
    {
      id: 3,
      name: "Aravind C Kumar",
      title: "CEO Section Infin-8 Foundation",
      description: "Coordinator, Emerge Startup Enclave | Innovation Leader",
      image: "/team/t3.webp",
    },
    {
      id: 4,
      name: "Dr. Inv. Shivakiran Makam",
      title: "Director for Strategy & Collaboration.",
      description:
        "Section Infin8 Foundation Startup Ecosystem Enabler, Mentor, Advisor, Policymaker",
      image: "/team/t4.webp",
    },
    {
      id: 5,
      name: "Anup Pai",
      title: "Founder, eSamudaay & Fintellix",
      description: "Banktech professional and Regtech Entrepreneur",
      image: "/team/t5.webp",
    },
    {
      id: 6,
      name: "Preksha Thej",
      title: "Program Manager, Mission Utthan",
      description:
        "Strategic Alliances Division at the National Centre for Biological Sciences",
      image: "/team/t6.webp",
    },
  ];

  // Responsive slides count
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      goToNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay, currentSlide, slidesToShow]);

  const maxSlide = Math.max(0, teamMembers.length - slidesToShow);

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev === 0 ? maxSlide : prev - 1));
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev >= maxSlide ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  return (
    <div
      id="team"
      className="w-full bg-linear-to-b bg-white py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl bg-white">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-orbitron font-bold text-[#12A2FB] tracking-wider">
            MEET OUR TEAM
          </h1>
        </div>

        {/* Carousel Container */}
        <div className="w-full relative bg-white px-2 lg:px-40">
          {/* Cards Container */}
          <div className="w-full overflow-hidden bg-white">
            <div
              className="w-full flex transition-transform duration-700 ease-in-out bg-white"
              style={{
                transform: `translateX(-${
                  currentSlide * (100 / slidesToShow)
                }%)`,
              }}
            >
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-3"
                  // style={{ width: `${100 / slidesToShow}% ` }}
                >
                  <div className="bg-linear-to-br bg-[#12A2FB] rounded-3xl p-6">
                    <div className="bg-linear-to-br bg-white rounded-2xl p-1 mb-4 overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-48 sm:h-56 rounded-xl object-fill"
                      />
                    </div>
                    <div className="text-center text-white">
                      <h3 className="text-xl sm:text-2xl font-bold mb-1">
                        {member.name}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold mb-1 text-white">
                        {member.title}
                      </p>
                      <p className="text-xs sm:text-sm text-white leading-relaxed">
                        {member.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {teamMembers.length > slidesToShow && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-6 bg-white hover:bg-blue-500 text-gray-800 hover:text-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
                aria-label="Previous team member"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-6 bg-white hover:bg-blue-500 text-gray-800 hover:text-white rounded-full p-3 shadow-lg transition-all duration-300 hover:scale-110 z-10"
                aria-label="Next team member"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Dots Indicator */}
        {teamMembers.length > slidesToShow && (
          <div className="flex justify-center mt-10 space-x-2">
            {Array.from({ length: maxSlide + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentSlide === index
                    ? "w-8 h-3 bg-blue-500"
                    : "w-3 h-3 bg-white"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
