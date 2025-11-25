import React from "react";
import { Instagram, Youtube, X } from "lucide-react";
import Link from "next/link";

const footerData = {
  brand: {
    name: "EMERGE",
    tagline: '"Startup lifestyle festival"',
    copyright: "Copyright © 2024 Elite Builders Inc. | All Rights Reserved",
  },
  navLinks: [
    { name: "About us", href: "#about" },
    { name: "Partners", href: "#partners" },
    { name: "Sponsors", href: "#sponsors" },
    { name: "Buildsmart", href: "#buildsmart" },
    { name: "Team", href: "#team" },
  ],
  socialLinks: [
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: X, href: "https://x.com", label: "X (Twitter)" },
  ],
};

const Footer = () => {
  return (
    <footer className="font-sans w-full bg-[#12A2FB] text-white pt-10 pb-4 md:pt-16 md:pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start border-b border-white border-opacity-30 pb-6 md:pb-8">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h3 className="text-4xl font-extrabold tracking-widest uppercase mb-1 font-orbitron">
              {footerData.brand.name}
            </h3>
            <p className="text-sm font-light italic opacity-80">
              {footerData.brand.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-3 font-semibold text-lg md:text-xl mb-6 md:mb-0">
            {footerData.navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#f1f1f1] transition duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex space-x-4 items-center mt-4 md:mt-0">
            {footerData.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border-2 border-white rounded-full hover:bg-white hover:text-blue-500 transition duration-300 transform hover:scale-110"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-4 flex flex-col lg:flex-row lg:justify-between justify-center items-center gap-y-3">
          <Link
            href={"https://brandandbrandz.com/"}
            target="_blank"
            rel="noopener noreferrer"
          >
            Designed and Built by BrandAndBrandz
          </Link>
          <p className="text-sm opacity-70">{footerData.brand.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
