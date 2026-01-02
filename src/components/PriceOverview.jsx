import Image from "next/image";
import Link from "next/link";
import bg from "../../public/scheduleOverview.webp"

export default function PriceOverview() {
  return (
    <div className="relative min-h-screen bg-slate-500 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={bg}
          alt="Beach pavilion setup"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-600/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header Section */}
          <div className="text-center mb-16 lg:mb-24">
            <h1 className="text-4xl sm:text-5xl font-orbitron lg:text-6xl font-bold text-white mb-6 tracking-wider">
              BOOK A STALL TO SHOWCASE YOUR STARTUP
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white max-w-4xl mx-auto leading-relaxed">
              Exhibit your project or business at the festival. Meet clients, investors, and
              supporters while gaining visibility in front of thousands of attendees.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="flex flex-col items-end space-y-6 max-w-sm ml-auto lg:max-w-md lg:space-y-8">
            {/* Pavilion Card */}
            <div className="w-full bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all hover:scale-105 transform">
              <h3 className="text-3xl sm:text-4xl font-bold font-orbitron text-[#12A2FB] mb-2 tracking-wide">
                PAVILION
              </h3>
              <p className="text-gray-900">
                <span className="text-2xl sm:text-3xl font-semibold">RS 30,000</span>
                <span className="text-lg sm:text-xl ml-2 text-gray-700">10X10 STALL SIZE</span>
              </p>
            </div>

            {/* Station Card */}
            <div className="w-full bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all hover:scale-105 transform">
              <h3 className="text-3xl sm:text-4xl font-bold font-orbitron text-[#12A2FB] mb-2 tracking-wide">
                STATION
              </h3>
              <p className="text-gray-900">
                <span className="text-2xl sm:text-3xl font-semibold">RS 20,000</span>
                <span className="text-lg sm:text-xl ml-2 text-gray-700">10X5 STALL SIZE</span>
              </p>
            </div>

            {/* Cubicle Card */}
            <div className="w-full bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl hover:shadow-3xl transition-all hover:scale-105 transform">
              <h3 className="text-3xl sm:text-4xl font-bold font-orbitron text-[#12A2FB] mb-2 tracking-wide">
                CUBICLE
              </h3>
              <p className="text-gray-900">
                <span className="text-2xl sm:text-3xl font-semibold">RS 8,000</span>
                <span className="text-lg sm:text-xl ml-2 text-gray-700">SI/8</span>
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-12 text-center">
              <Link
                href="https://docs.google.com/forms/d/e/1FAIpQLScRQKG3ziv3tK8nowyy6s6nYCXTOiHk9-hsSz-ctQuUzEdizA/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-[#12A2FB] font-bold font-orbitron px-10 py-4 rounded-full hover:bg-[#12A2FB] hover:text-white transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl text-lg sm:text-xl border-2 border-white"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}