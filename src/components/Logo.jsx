import React from "react";
import GOI from "../../public/partners/p1.webp";
import Tapasya from "../../public/partners/p2.webp";
import MBF from "../../public/assets/3.webp";
import Infin from "../../public/assets/4.webp";
import Image from "next/image";

const Logo = () => {
  return (
    <section className="bg-white py-12">
      <div className="flex flex-wrap md:flex-row md:justify-evenly justify-center items-center gap-8">
        <div className="flex flex-col justify-center items-center gap-1">
          <p className="text-black text-sm">Strategic Alliance Division</p>
          <Image src={GOI} alt="GOI" className="w-48 h-16" />
        </div>
        <Image src={Tapasya} alt="Tapasya" className="w-34 h-16" />
        <Image src={MBF} alt="MBF" className="w-28 h-16" />
        <Image src={Infin} alt="Infin" className="w-34 h-16" />
      </div>
    </section>
  );
};

export default Logo;
