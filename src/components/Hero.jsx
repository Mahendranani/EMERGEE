import Image from "next/image";
import bg from "../../public/Hero-bg.webp"
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <Image
        src={bg}
        alt="Beach Background"
        fill
        className="object-cover -z-10"
      />

      <div className="px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl text-[#FDFDFD] font-bold font-orbitron leading-tight drop-shadow-md">
          The Beachside Startup Festival
        </h1>

        <h2 className="mt-6 text-xl md:text-2xl text-[#FDFDFD] drop-shadow-md font-semibold">
          9–11 January 2026 | Tannirbhavi Beach, Mangaluru
        </h2>

        <p className="mt-6 text-lg md:text-xl text-[#FDFDFD] font-light drop-shadow-md">
          A three-day innovation festival bringing founders, investors,
          experts and emerging talent together by the coast.
        </p>

      <Link href={"#contact"}>
         <button className="mt-10 bg-[#FDFDFD] py-3 px-8 rounded-full text-lg font-semibold text-[#12A2FB] shadow-lg cursor-pointer">
          Contact Now
        </button>
      </Link>
      </div>
    </section>
  );
}