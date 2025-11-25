"use client";

import Image from "next/image";

import s1 from "../../public/sponsors/s1.webp";
import s2 from "../../public/sponsors/s2.webp";
import s3 from "../../public/sponsors/s3.webp";

export default function Sponsors() {
  return (
    <section id="sponsors" className="py-20 bg-white text-black">
      
      <h2 className="text-center text-4xl md:text-5xl font-orbitron font-bold tracking-wide text-[#12A2FB]">
        OUR SPONSORS
      </h2>

      <p className="max-w-3xl mx-auto text-center mt-6 text-lg text-[#333] px-4">
        Proudly supported by industry leaders who believe in empowering today’s 
        innovators and building tomorrow’s breakthroughs.
      </p>

      <div
        className="
          mt-14
          grid grid-cols-1 sm:grid-cols-3
          gap-10 md:gap-16
          place-items-center
          px-6 md:px-20
        "
      >
        <Image src={s1} alt="sponsor 1" className="w-40 sm:w-48" />
        <Image src={s2} alt="sponsor 2" className="w-40 sm:w-48" />
        <Image src={s3} alt="sponsor 3" className="w-40 sm:w-48" />
      </div>

    </section>
  );
}
