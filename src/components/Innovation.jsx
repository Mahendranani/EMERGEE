import React from "react";
import { cardData, sharkTankData } from "@/utils/data";
import Link from "next/link";

const BuildSmartCard = () => {
  return (
    <section
      id="buildsmart"
      className="py-16 bg-white min-h-screen flex flex-col items-center"
    >
      <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-[#12A2FB] mb-12 text-center tracking-wide">
        {cardData.header}
      </h1>

      <div className="max-w-4xl w-full mx-4 lg:mx-auto bg-white overflow-hidden">
        <div className="flex flex-col md:flex-row p-2 gap-8 items-center">
          <div className="md:w-1/2 w-full flex justify-center">
            <img
              src={cardData.image}
              alt="Build Innovation Image"
              className="w-full h-auto lg:h-[350px]"
            />
          </div>

          <div className="md:w-1/2 w-full space-y-4 text-gray-700 md:text-left text-center">
            <h2 className="text-xl font-bold text-gray-900 leading-snug">
              {cardData.title}
            </h2>

            <p className="text-base leading-relaxed">{cardData.description}</p>

            <p className="text-sm font-semibold pt-2">
              {cardData.collaboration}
            </p>

            <button
              onClick={() => console.log("Navigating to challenge details...")}
              className="mt-6 px-8 py-3 bg-[#12A2FB] text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-300 transform hover:scale-105 active:scale-95 text-lg"
            >
              <Link
                href="https://buildsmartinnovation.space/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {cardData.buttonText}
              </Link>
            </button>
          </div>
        </div>
      </div>

      {/* Shark Tank Section */}
      <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-[#12A2FB] mb-12 mt-20 text-center tracking-wide">
        {sharkTankData.header}
      </h1>

      <div className="max-w-4xl w-full mx-4 lg:mx-auto bg-white overflow-hidden">
        <div className="flex flex-col md:flex-row p-2 gap-8 items-center">
          <div className="md:w-1/2 w-full flex justify-center">
            <img
              src={sharkTankData.image}
              alt="Shark Tank Image"
              className="w-full h-auto lg:h-[350px]"
            />
          </div>

          <div className="md:w-1/2 w-full space-y-4 text-gray-700 md:text-left text-center">
            <h2 className="text-xl font-bold text-gray-900 leading-snug">
              {sharkTankData.title}
            </h2>

            <p className="text-base leading-relaxed">{sharkTankData.description}</p>

            <p className="text-sm font-semibold pt-2">
              {sharkTankData.collaboration}
            </p>

            <Link
              href="https://forms.gle/FHgdqfDfKAf1hCUV6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 px-10 py-4 bg-gradient-to-r from-[#12A2FB] to-[#0E8BD9] text-white font-bold rounded-full hover:from-[#0E8BD9] hover:to-[#12A2FB] transition-all duration-300 transform hover:scale-110 active:scale-95 text-lg shadow-lg hover:shadow-2xl"
            >
              {sharkTankData.buttonText}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuildSmartCard;
