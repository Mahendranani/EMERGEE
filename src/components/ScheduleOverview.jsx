"use client";

import Image from "next/image";
import day1 from "../../public/schedule/s1.webp";
import day2 from "../../public/schedule/s2.webp";
import day3 from "../../public/schedule/s3.webp";

export default function ScheduleOverview() {
  return (
    <section className="py-20 bg-white text-black">
      <h2 className="text-center text-4xl md:text-5xl font-bold font-orbitron text-[#12A2FB] tracking-wide">
        SCHEDULE OVERVIEW
      </h2>

      <p className="text-center mt-6 text-lg max-w-3xl mx-auto text-black pb-12">
        Three days designed for learning, pitching, and meaningful connections,
        with every session focused on helping founders gain clarity, confidence,
        and real opportunities.
      </p>

      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 px-4 place-items-center">
        <div>
          <Image src={day1} alt="day1" className="w-full h-auto" />
        </div>

        <div>
          <Image src={day2} alt="day2" className="w-full h-auto" />
        </div>

        <div>
          <Image src={day3} alt="day3" className="w-full h-auto" />
        </div>
      </div>
    </section>
  );
}
