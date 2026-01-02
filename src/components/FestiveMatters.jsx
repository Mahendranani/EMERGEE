'use client'

import Link from 'next/link'
import AnimatedCounter from './AnimatedCounter'

export default function FestivalMatters() {
  return (
    <div className="min-h-screen bg-linear-to-br bg-[#12A2FB] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-orbitron lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Why This Festival Matters
          </h1>
          <p className="text-lg sm:text-xl text-[#FDFDFD] max-w-4xl mx-auto">
            Where high-impact opportunities meet real ecosystem value Built for
            founders, investors, and innovators to move faster.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Expected Footfall Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#12A2FB] mb-3 font-orbitron">
              <AnimatedCounter end={100000} duration={2500} />
            </h2>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
              Expected Footfall
            </h3>
            <p className="text-[#1E1E1E] leading-relaxed">
              A massive, diverse crowd that gives your startup real visibility and discovery
              opportunities.
            </p>
          </div>

          {/* Participants Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#12A2FB] mb-3 font-orbitron">
              <AnimatedCounter end={1000} duration={2500} />
            </h2>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
              Participants
            </h3>
            <p className="text-[#1E1E1E] leading-relaxed">
              Founders, students, innovators, and early adopters perfect for testing ideas, getting
              feedback, and networking.
            </p>
          </div>

          {/* Investors Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#12A2FB] mb-3 font-orbitron">
              <AnimatedCounter end={50} duration={2000} />
            </h2>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
              Investors
            </h3>
            <p className="text-[#1E1E1E] leading-relaxed">
              Direct access to active angels, VCs, micro-VCs, and institutional investors who
              are looking for investable teams.
            </p>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mentors Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#12A2FB] mb-3 font-orbitron">
              <AnimatedCounter end={100} duration={2000} />
            </h2>
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3">
              Mentors
            </h3>
            <p className="text-[#1E1E1E] leading-relaxed">
              Industry experts across tech, product, marketing, finance, and design.
              They offer hands-on guidance with sharp, actionable feedback.
              Get direct support to refine your idea, execution, and pitch.
            </p>
          </div>

          {/* Free Entry Card */}
          <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#12A2FB] mb-4 font-orbitron">
              Free Entry for All Registered Attendees
            </h3>
            <p className="text-[#1E1E1E] leading-relaxed mb-6">
              Open access for all attendees, plus official e-certificates for
              workshops and pitches. A simple, zero-cost way to learn, network,
              and build your professional profile.
            </p>
            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLScRQKG3ziv3tK8nowyy6s6nYCXTOiHk9-hsSz-ctQuUzEdizA/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#12A2FB] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#0E8BD9] transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-xl"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}