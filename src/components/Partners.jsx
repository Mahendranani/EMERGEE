"use client";

import Image from "next/image";

import p1 from "../../public/partners/p1.webp";
import p2 from "../../public/partners/p2.webp";
import p3 from "../../public/partners/p3.webp";
import p4 from "../../public/partners/p4.webp";
import p5 from "../../public/partners/p5.webp";
import p6 from "../../public/partners/p6.webp";
import p7 from "../../public/partners/p7.webp";
import p8 from "../../public/partners/p8.webp";

export default function Partners() {
  return (
    <section id="partners" className="py-20 bg-white text-black">

      <h2 className="text-center text-4xl md:text-5xl font-orbitron font-bold tracking-wide text-[#12A2FB]">
        OUR PARTNERS
      </h2>

      <p className="max-w-3xl mx-auto text-center mt-6 text-lg text-[#333] px-4">
        A growing community shaping the future, EMERGE 2026 unites founders,
        investors, creators and students to collaborate and drive meaningful
        innovation.
      </p>

      <div className="
        mt-14 
        grid grid-cols-2 sm:grid-cols-3 
        gap-10 md:gap-16 
        place-items-center 
        px-6 md:px-20
      ">
        <Image src={p1} alt="partner 1" className="w-52 h-20 sm:w-40" />
        <Image src={p2} alt="partner 2" className="w-32 sm:w-40" />
        <Image src={p3} alt="partner 3" className="w-32 sm:w-40" />
        <Image src={p4} alt="partner 4" className="w-32 sm:w-40" />
        <Image src={p5} alt="partner 5" className="w-28 sm:w-36" />
        <Image src={p6} alt="partner 6" className="w-32 sm:w-40" />
        <Image src={p7} alt="partner 7" className="w-32 sm:w-40" />
        <Image src={p8} alt="partner 8" className="w-32 sm:w-40" />
      </div>

    </section>
  );
}
