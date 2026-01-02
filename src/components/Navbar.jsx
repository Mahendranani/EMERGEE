"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="
      absolute top-6 left-1/2 -translate-x-1/2 z-50 
      w-[92%] md:w-[80%] 
     bg-[#FDFDFD] backdrop-blur-xl 
      lg:rounded-full rounded-xl border border-white/40 shadow-lg
    ">
      <div className="
        flex items-center lg:justify-evenly justify-between 
        px-5 md:px-10 py-4
      ">
        <div className="hidden md:flex items-center gap-10 font-medium text-[#0f0f0f]">
          <Link href="/#about" className="hover:text-[#12A2FB] transition text-lg">
            About us
          </Link>
          <Link href="/#partners" className="hover:text-[#12A2FB] transition text-lg">
            Partners
          </Link>
        </div>

        <Link
          href="/"
          className="text-2xl md:text-3xl font-orbitron font-bold tracking-widest text-[#12A2FB]"
        >
          EMERGE
        </Link>

        <div className="hidden md:flex items-center gap-10 font-medium text-[#0f0f0f]">
          <Link href="/#sponsors" className="hover:text-[#12A2FB] transition text-lg">
            Sponsors
          </Link>
          <Link href="/#team" className="hover:text-[#12A2FB] transition text-lg">
            Team
          </Link>
        </div>

        <button
          className="md:hidden text-[#004E98]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} strokeWidth={2.5} /> : <Menu size={30} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="
          md:hidden 
          bg-white
          text-[#0f0f0f] 
          shadow-lg 
          px-6 py-4 
          space-y-4 
          font-medium text-lg
          rounded-xl
        ">
          <Link href="/#about" className="block" onClick={() => setOpen(false)}>About us</Link>
          <Link href="/#partners" className="block" onClick={() => setOpen(false)}>Partners</Link>
          <Link href="/#sponsors" className="block" onClick={() => setOpen(false)}>Sponsors</Link>
          <Link href="/#team" className="block" onClick={() => setOpen(false)}>Team</Link>
        </div>
      )}
    </nav>
  );
}
