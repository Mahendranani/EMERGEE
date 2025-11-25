import React from "react";
import { aboutData } from "@/utils/data";

const EmergeAboutSection = () => {
  return (
    <section id="about" className="w-full py-12 bg-white">
      <div className="flex flex-col justify-center items-center">
        <div className="bg-[#1C85F8] w-full">
          <h1 className="text-3xl sm:text-4xl font-orbitron font-extrabold text-[#EFF713] tracking-widest uppercase p-4 text-center">
            {aboutData.title}
          </h1>
        </div>

        <div className="bg-white p-6 md:p-10 lg:w-[70%]">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="md:w-1/2 w-full shrink-0">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={aboutData.imageUrl}
                  alt={aboutData.imageAlt}
                  className="w-full h-auto lg:h-[365px] object-cover rounded-md"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/600x400/2c3e50/ffffff?text=Image+Missing";
                  }}
                />
              </div>
            </div>

            <div className="md:w-1/2 w-full text-gray-800 text-lg leading-relaxed space-y-4">
              {aboutData.description.map((paragraph, idx) => (
                <p key={idx} className="text-base sm:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergeAboutSection;
