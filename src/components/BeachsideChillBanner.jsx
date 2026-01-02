import React from "react";

const bannerData = {
  headline1: "SEE YOU WHERE BIG IDEAS MEET",
  headline2: "BEACHSIDE CHILL.",
  subtext1: "THE BEACHSIDE STARTUP FESTIVAL",
  subtext2: "JAN 09 – JAN 11, 2026",
  address: "“SAI ASHRAYA”, ARYA SAMAJ ROAD, BALMATTA, MANGALURU – 575003",
};

const BeachsideChillBanner = () => {
  return (
    <section
      id="contact"
      className="font-sans w-full py-16 sm:py-24 md:py-32 
                        bg-linear-to-br bg-[#12A2FB] 
                        shadow-2xl overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="uppercase tracking-widest leading-tight mb-8">
          <h1 className="text-3xl font-orbitron sm:text-5xl md:text-6xl font-bold mb-2">
            {bannerData.headline1}
          </h1>
          <h2 className="text-3xl font-orbitron sm:text-5xl md:text-6xl font-bold">
            {bannerData.headline2}
          </h2>
        </div>

        <div className="space-y-3 font-medium text-xl sm:text-lg tracking-wider pt-6 mx-auto max-w-lg">
          <p className="uppercase text-white text-opacity-80">
            {bannerData.subtext1}
          </p>

          <p className="text-white font-bold text-2xl sm:text-3xl">
            {bannerData.subtext2}
          </p>
        </div>

        <p className="mt-8 text-base sm:text-lg text-xl text-white text-opacity-90 font-light tracking-wide max-w-xl mx-auto">
          {bannerData.address}
        </p>

        {/* Contact Us Section */}
        <div className="mt-10 mb-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 font-orbitron">
            CONTACT US:
          </h3>
          <p className="text-lg text-white/90">
            To Register/Book a Stall/Inquiry
          </p>
        </div>

        <div className="w-full flex flex-col justify-center items-center gap-3 py-4">
          <div className="flex justify-center items-center space-x-4">
            <p className="text-lg font-semibold">Aditya Swaroop</p>
            <p className="text-lg font-semibold">99869 24322</p>
          </div>
          <div className="flex justify-center items-center space-x-4">
            <p className="text-lg font-semibold">Aravind Kumar</p>
            <p className="text-lg font-semibold">98444 68159</p>
          </div>
          <p className="text-lg font-semibold">Info@sectioninfin8.org</p>
        </div>
      </div>
    </section>
  );
};

export default BeachsideChillBanner;
