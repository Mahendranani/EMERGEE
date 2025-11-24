import Image from "next/image";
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
              SCHEDULE OVERVIEW
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white max-w-4xl mx-auto leading-relaxed">
              Three days designed for learning, pitching, and meaningful connections, with every
              session focused on helping founders gain clarity, confidence, and real
              opportunities.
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
                <span className="text-lg sm:text-xl ml-2 text-gray-700">5X5 STALL SIZE</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}