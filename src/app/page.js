"use client";

import { useEffect, useState, useRef } from "react";
import { Orbitron, Poppins } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

function CountUp({ end, duration = 1500, suffix = "+" }) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const startCount = () => {
      if (started) return;
      setStarted(true);
      let startTime = null;

      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const current = Math.floor(progress * end);
        setValue(current);
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      startCount();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCount();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [end, duration, started]);

  const display = started ? value : 0;
  const formatted = display.toLocaleString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

const scheduleCards = [
  {
    key: "day1",
    image: "/schedule/s1.webp",
    day: "Day 1 – 9 Jan",
    title: "Kickoff & Immersion",
    text:
      "Opening ceremony, startup zones, mentor interactions, and a relaxed mixer by the beach to meet everyone.",
  },
  {
    key: "day2",
    image: "/schedule/s2.webp",
    day: "Day 2 – 10 Jan",
    title: "Pitches, Panels & Workshops",
    text:
      "Startup pitches, investor huddles, practical workshops, and showcases of the busiest innovation zones.",
  },
  {
    key: "day3",
    image: "/schedule/s3.webp",
    day: "Day 3 – 11 Jan",
    title: "Finals & Celebration",
    text:
      "Final pitch rounds, awards, partner announcements, and a closing networking night by the beach.",
  },
];

const stallCards = [
  { title: "PAVILION", price: "₹ 30,000", size: "10×10 STALL SIZE" },
  { title: "STATION", price: "₹ 20,000", size: "10×5 STALL SIZE" },
  { title: "CUBICLE", price: "₹ 8,000", size: "5×5 STALL SIZE" },
];

const partnerLogos = [
  "/partners/p1.webp",
  "/partners/p2.webp",
  "/partners/p3.webp",
  "/partners/p4.webp",
  "/partners/p5.webp",
  "/partners/p6.webp",
];

const recapImages = ["/recap/r1.webp", "/recap/r2.webp", "/recap/r3.webp"];

export default function Home() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll(".em-animate")
    );

    if (!elements.length) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`em-page ${poppins.className}`}>
      <main>
        {/* HERO */}
        <section id="hero" className="em-hero">
          <div className="em-hero-bg" />

          <div className="em-hero-inner">
            {/* NAVBAR */}
            <nav className="em-nav">
              <div className="em-nav-group">
                <a href="#about" className="em-nav-link em-nav-link--active">
                  About us
                </a>
                <a href="#partners" className="em-nav-link">
                  Partners
                </a>
              </div>

              <a href="#hero" className={`em-nav-logo ${orbitron.className}`}>
                EMERGE
              </a>

              <div className="em-nav-group">
                <a href="#sponsors" className="em-nav-link">
                  Sponsors
                </a>
                <a href="#team" className="em-nav-link">
                  Team
                </a>
              </div>
            </nav>

            {/* HERO CONTENT */}
            <div className="em-hero-content em-animate">
              <h1 className={`em-hero-title ${orbitron.className}`}>
                The Beachside Startup Festival
              </h1>
              <p className="em-hero-subtitle">
                9–11 January 2026 | Tannirbhavi Beach, Mangaluru
              </p>
              <p className="em-hero-text">
                A three-day innovation festival bringing founders, investors,
                experts and emerging talent together by the coast.
              </p>
              <button className="em-btn-primary">Register Now</button>
            </div>
          </div>
        </section>

        {/* ABOUT EMERGE 2026 */}
        <section id="about" className="em-section em-about">
          <div className="em-container em-animate">
            <div className="em-about-logos">
              <img src="/assets/1.webp" alt="Logo 1" className="em-about-logo" />
              <img src="/assets/2.webp" alt="Logo 2" className="em-about-logo" />
              <img src="/assets/3.webp" alt="Logo 3" className="em-about-logo" />
              <img src="/assets/4.webp" alt="Logo 4" className="em-about-logo" />
            </div>

            <div className="em-about-banner">
              <h2 className={`em-about-title ${orbitron.className}`}>
                ABOUT EMERGE 2026
              </h2>
            </div>

            <div className="em-about-layout">
              <div className="em-about-image-wrap">
                <img
                  src="/about.webp"
                  alt="Beachside stage"
                  className="em-about-image"
                />
              </div>
              <div className="em-about-text">
                <p>
                  EMERGE is a coastal innovation summit built to spark clear
                  thinking and meaningful collaboration.
                </p>
                <p>
                  Set against a calm beachside backdrop, it brings together
                  founders, students, creators, investors, and industry leaders
                  to explore emerging opportunities in deep tech, AI, climate
                  resilience, space innovation, and community problem-solving.
                </p>
                <p>
                  Hosted by Tapasya Foundation, the summit also supports
                  initiatives that strengthen local communities and the regional
                  innovation ecosystem.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY THIS FESTIVAL MATTERS */}
        <section className="em-section em-why">
          <div className="em-container em-animate">
            <div className="em-why-header">
              <h2 className={`em-section-title ${orbitron.className}`}>
                Why This Festival Matters
              </h2>
              <p className="em-section-subtitle">
                Where high-impact opportunities meet real ecosystem value. Built
                for founders, investors, and innovators to move faster.
              </p>
            </div>

            <div className="em-why-grid">
              <div className="em-why-card">
                <div className={`em-why-number ${orbitron.className}`}>
                  <CountUp end={100000} />
                </div>
                <div className="em-why-heading">Expected Footfall</div>
                <p className="em-why-text">
                  A massive, diverse crowd that gives your startup real
                  visibility and discovery opportunities.
                </p>
              </div>

              <div className="em-why-card">
                <div className={`em-why-number ${orbitron.className}`}>
                  <CountUp end={1000} />
                </div>
                <div className="em-why-heading">Participants</div>
                <p className="em-why-text">
                  Founders, students, innovators, and early adopters perfect for
                  testing ideas, getting feedback, and networking.
                </p>
              </div>

              <div className="em-why-card">
                <div className={`em-why-number ${orbitron.className}`}>
                  <CountUp end={50} />
                </div>
                <div className="em-why-heading">Investors</div>
                <p className="em-why-text">
                  Direct access to active angels, VCs, and institutional
                  investors who are looking for investable teams.
                </p>
              </div>

              <div className="em-why-card em-why-card--wide">
                <div className={`em-why-number ${orbitron.className}`}>
                  <CountUp end={100} />
                </div>
                <div className="em-why-heading">Mentors</div>
                <p className="em-why-text">
                  Industry experts across tech, product, marketing, finance, and
                  design offering sharp, actionable feedback to refine your
                  idea, execution, and pitch.
                </p>
              </div>

              <div className="em-why-card">
                <div className={`em-why-number ${orbitron.className}`}>
                  Free Entry
                </div>
                <div className="em-why-heading">
                  For All Registered Attendees
                </div>
                <p className="em-why-text">
                  Open access for attendees plus official e-certificates for
                  workshops and sessions – a zero-cost way to learn and build
                  your profile.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SCHEDULE – 3 DAY CARDS */}
        <section className="em-section em-schedule">
          <div className="em-container em-animate">
            <div className="em-schedule-header">
              <h2 className={`em-section-title ${orbitron.className}`}>
                SCHEDULE OVERVIEW
              </h2>
              <p className="em-section-subtitle" style={{ color: "#4b5563" }}>
                Three days designed for learning, pitching, and meaningful
                connections, with every session focused on helping founders gain
                clarity, confidence, and real opportunities.
              </p>
            </div>

            <div className="em-schedule-grid">
              {scheduleCards.map((card) => (
                <article key={card.key} className="em-schedule-card">
                  <div className="em-schedule-card-image-wrap">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="em-schedule-card-image"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* STALL PACKAGES / SPONSORS */}
        <section id="sponsors" className="em-section em-stalls">
          <div className="em-container em-animate">
            <div className="em-stalls-header">
              <h2 className={`em-section-title ${orbitron.className}`}>
                SCHEDULE OVERVIEW
              </h2>
              <p className="em-section-subtitle" style={{ color: "#4b5563" }}>
                Explore showcase zones designed for partners, sponsors, and
                exhibitors to present their solutions to a high-intent audience.
              </p>
            </div>

            <div className="em-stalls-hero">
              <img
                src="/schedule Overview.webp"
                alt="Partner stalls at the beach"
                className="em-stalls-bg"
              />
              <div className="em-stalls-overlay" />
              <div className="em-stalls-cards">
                {stallCards.map((item) => (
                  <div key={item.title} className="em-stalls-card">
                    <p className={`em-stalls-title ${orbitron.className}`}>
                      {item.title}
                    </p>
                    <p className="em-stalls-price">{item.price}</p>
                    <p className="em-stalls-size">{item.size}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BUILD SMART INNOVATION */}
        <section className="em-section em-build">
          <div className="em-container em-animate">
            <div className="em-build-header">
              <h2 className={`em-section-title ${orbitron.className}`}>
                Build smart innovation
              </h2>
            </div>

            <div className="em-build-layout">
              <div className="em-build-image-wrap">
                <img
                  src="/build.webp"
                  alt="Build Smart Innovation Challenge"
                  className="em-build-image"
                />
              </div>
              <div className="em-build-text">
                <p className="em-build-text-strong">
                  buildsmartinnovation – CREDAI Mangalore Innovation Challenge
                </p>
                <p>
                  A platform inviting innovators, startups, and students to
                  develop impactful, sustainable, and technology-driven
                  solutions for the real estate and construction sector. The
                  objective is clear: drive smarter, greener, and more efficient
                  industry practices.
                </p>
                <p>
                  In collaboration with Section Infin-8 Foundation and Mission
                  UTTHAN.
                </p>
                <button className="em-btn-secondary">Read more</button>
              </div>
            </div>
          </div>
        </section>

        {/* OUR PARTNERS */}
        <section id="partners" className="em-section em-partners">
          <div className="em-container em-animate">
            <h2 className={`em-section-title ${orbitron.className}`}>
              OUR PARTNERS
            </h2>
            <p className="em-section-subtitle" style={{ color: "#4b5563" }}>
              A growing community shaping the future. EMERGE 2026 unites
              founders, investors, creators and students to collaborate and
              drive meaningful innovation.
            </p>

            <div className="em-partners-logos">
              {partnerLogos.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={`Partner ${index + 1}`}
                  className="em-partner-logo"
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="em-cta">
          <div className="em-cta-inner em-animate">
            <h2 className={`em-cta-title ${orbitron.className}`}>
              SEE YOU WHERE BIG IDEAS MEET BEACHSIDE CHILL.
            </h2>
            <p className="em-cta-subtitle">THE BEACHSIDE STARTUP FESTIVAL</p>
            <p className="em-cta-subtitle">JAN 09 – JAN 11, 2026</p>
            <p className="em-cta-text">
              “Sai Ashraya”, Arya Samaj Road, Balmatta, Mangaluru – 575003
            </p>
          </div>
        </section>

        {/* EMERGE 2024–25 RECAP */}
        <section id="team" className="em-section em-recap">
          <div className="em-container em-animate">
            <h2 className={`em-section-title ${orbitron.className}`}>
              EMERGE 2024–25 RECAP
            </h2>
            <div className="em-recap-grid">
              {recapImages.map((src, index) => (
                <div key={src} className="em-recap-image-wrap">
                  <img
                    src={src}
                    alt={`Emerge recap ${index + 1}`}
                    className="em-recap-image"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VIDEO SECTION */}
        <section className="em-video">
          <div className="em-video-wrapper em-animate">
            <div className="em-video-card">
              <img
                src="/schedule Overview.webp"
                alt="Festival video cover"
                className="em-video-bg"
              />
              <div className="em-video-tint" />
              <div className="em-video-play">
                <div className="em-video-play-circle">
                  <div className="em-video-play-icon" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
// "use client";

// import { useEffect } from "react";
// import { Orbitron, Poppins } from "next/font/google";

// const orbitron = Orbitron({
//   subsets: ["latin"],
//   weight: ["500", "600", "700"],
// });

// const poppins = Poppins({
//   subsets: ["latin"],
//   weight: ["400", "500", "600"],
// });

// const scheduleCards = [
//   {
//     key: "day1",
//     image: "/schedule/s1.webp",
//     day: "Day 1  9 Jan",
//     title: "Kickoff & Immersion",
//     text:
//       "Opening ceremony, startup zones, mentor interactions, and a relaxed mixer by the beach to meet everyone.",
//   },
//   {
//     key: "day2",
//     image: "/schedule/s2.webp",
//     day: "Day 2  10 Jan",
//     title: "Pitches, Panels & Workshops",
//     text:
//       "Startup pitches, investor huddles, practical workshops, and showcases of the busiest innovation zones.",
//   },
//   {
//     key: "day3",
//     image: "/schedule/s3.webp",
//     day: "Day 3  11 Jan",
//     title: "Finals & Celebration",
//     text:
//       "Final pitch rounds, awards, partner announcements, and a closing networking night by the beach.",
//   },
// ];

// const stallCards = [
//   { title: "PAVILION", price: " 30,000", size: "10 d10 STALL SIZE" },
//   { title: "STATION", price: " 20,000", size: "10 d5 STALL SIZE" },
//   { title: "CUBICLE", price: " 8,000", size: "5 d5 STALL SIZE" },
// ];

// const partnerLogos = [
//   "/partners/p1.webp",
//   "/partners/p2.webp",
//   "/partners/p3.webp",
//   "/partners/p4.webp",
//   "/partners/p5.webp",
//   "/partners/p6.webp",
// ];

// const recapImages = ["/recap/r1.webp", "/recap/r2.webp", "/recap/r3.webp"];

// export default function Home() {
//   useEffect(() => {
//     const elements = Array.from(
//       document.querySelectorAll<HTMLElement>(".em-animate")
//     );

//     if (elements.length === 0) return;

//     if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
//       elements.forEach((el) => el.classList.add("is-visible"));
//       return;
//     }

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("is-visible");
//             observer.unobserve(entry.target);
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );

//     elements.forEach((el) => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

//   return (
//     <div className={`em-page ${poppins.className}`}>
//       <main>
//         <section id="hero" className="em-hero">
//           <div className="em-hero-bg" />

//           <div className="em-hero-inner">
//             <nav className="em-nav">
//               <div className="em-nav-group">
//                 <a href="#about" className="em-nav-link em-nav-link--active">
//                   About us
//                 </a>
//                 <a href="#partners" className="em-nav-link">
//                   Partners
//                 </a>
//               </div>

//               <a href="#hero" className={`em-nav-logo ${orbitron.className}`}>
//                 EMERGE
//               </a>

//               <div className="em-nav-group">
//                 <a href="#sponsors" className="em-nav-link">
//                   Sponsors
//                 </a>
//                 <a href="#team" className="em-nav-link">
//                   Team
//                 </a>
//               </div>
//             </nav>

//             <div className="em-hero-content em-animate">
//               <h1 className={`em-hero-title ${orbitron.className}`}>
//                 The Beachside Startup Festival
//               </h1>
//               <p className="em-hero-subtitle">
//                 911 January 2026 | Tannirbhavi Beach, Mangaluru
//               </p>
//               <p className="em-hero-text">
//                 A three-day innovation festival bringing founders, investors,
//                 experts and emerging talent together by the coast.
//               </p>
//               <button className="em-btn-primary">Register Now</button>
//             </div>
//           </div>
//         </section>

//         <section id="about" className="em-section em-about">
//           <div className="em-container em-animate">
//             <div className="em-about-logos">
//               <img src="/assets/1.webp" alt="Logo 1" className="em-about-logo" />
//               <img src="/assets/2.webp" alt="Logo 2" className="em-about-logo" />
//               <img src="/assets/3.webp" alt="Logo 3" className="em-about-logo" />
//               <img src="/assets/4.webp" alt="Logo 4" className="em-about-logo" />
//             </div>

//             <div className="em-about-banner">
//               <h2 className={`em-about-title ${orbitron.className}`}>
//                 ABOUT EMERGE 2026
//               </h2>
//             </div>

//             <div className="em-about-layout">
//               <div className="em-about-image-wrap">
//                 <img
//                   src="/about.webp"
//                   alt="Beachside stage"
//                   className="em-about-image"
//                 />
//               </div>
//               <div className="em-about-text">
//                 <p>
//                   EMERGE is a coastal innovation summit built to spark clear
//                   thinking and meaningful collaboration.
//                 </p>
//                 <p>
//                   Set against a calm beachside backdrop, it brings together
//                   founders, students, creators, investors, and industry leaders
//                   to explore emerging opportunities in deep tech, AI, climate
//                   resilience, space innovation, and community problem-solving.
//                 </p>
//                 <p>
//                   Hosted by Tapasya Foundation, the summit also supports
//                   initiatives that strengthen local communities and the
//                   regional innovation ecosystem.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="em-section em-why">
//           <div className="em-container em-animate">
//             <div className="em-why-header">
//               <h2 className={`em-section-title ${orbitron.className}`}>
//                 Why This Festival Matters
//               </h2>
//               <p className="em-section-subtitle">
//                 Where high-impact opportunities meet real ecosystem value. Built
//                 for founders, investors, and innovators to move faster.
//               </p>
//             </div>

//             <div className="em-why-grid">
//               <div className="em-why-card">
//                 <div className={`em-why-number ${orbitron.className}`}>
//                   100,000+
//                 </div>
//                 <div className="em-why-heading">Expected Footfall</div>
//                 <p className="em-why-text">
//                   A massive, diverse crowd that gives your startup real
//                   visibility and discovery opportunities.
//                 </p>
//               </div>

//               <div className="em-why-card">
//                 <div className={`em-why-number ${orbitron.className}`}>
//                   1,000+
//                 </div>
//                 <div className="em-why-heading">Participants</div>
//                 <p className="em-why-text">
//                   Founders, students, innovators, and early adopters perfect for
//                   testing ideas, getting feedback, and networking.
//                 </p>
//               </div>

//               <div className="em-why-card">
//                 <div className={`em-why-number ${orbitron.className}`}>
//                   50+
//                 </div>
//                 <div className="em-why-heading">Investors</div>
//                 <p className="em-why-text">
//                   Direct access to active angels, VCs, and institutional
//                   investors who are looking for investable teams.
//                 </p>
//               </div>

//               <div className="em-why-card em-why-card--wide">
//                 <div className={`em-why-number ${orbitron.className}`}>
//                   100+
//                 </div>
//                 <div className="em-why-heading">Mentors</div>
//                 <p className="em-why-text">
//                   Industry experts across tech, product, marketing, finance, and
//                   design offering sharp, actionable feedback to refine your
//                   idea, execution, and pitch.
//                 </p>
//               </div>

//               <div className="em-why-card">
//                 <div className={`em-why-number ${orbitron.className}`}>
//                   Free Entry
//                 </div>
//                 <div className="em-why-heading">
//                   For All Registered Attendees
//                 </div>
//                 <p className="em-why-text">
//                   Open access for attendees plus official e-certificates for
//                   workshops and sessions  a zero-cost way to learn and
//                   build your profile.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="em-section em-schedule">
//           <div className="em-container em-animate">
//             <div className="em-schedule-header">
//               <h2 className={`em-section-title ${orbitron.className}`}>
//                 SCHEDULE OVERVIEW
//               </h2>
//               <p className="em-section-subtitle" style={{ color: "#4b5563" }}>
//                 Three days designed for learning, pitching, and meaningful
//                 connections, with every session focused on helping founders gain
//                 clarity, confidence, and real opportunities.
//               </p>
//             </div>

//             <div className="em-schedule-grid">
//               {scheduleCards.map((card) => (
//                 <article key={card.key} className="em-schedule-card">
//                   <div className="em-schedule-card-image-wrap">
//                     <img
//                       src={card.image}
//                       alt={card.title}
//                       className="em-schedule-card-image"
//                     />
//                   </div>
//                   <div className="em-schedule-card-body">
//                     <p
//                       className={`em-schedule-card-day ${orbitron.className}`}
//                     >
//                       {card.day}
//                     </p>
//                     <p className="em-schedule-card-title">{card.title}</p>
//                     <p className="em-schedule-card-text">{card.text}</p>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         <section id="sponsors" className="em-section em-stalls">
//           <div className="em-container em-animate">
//             <div className="em-stalls-header">
//               <h2 className={`em-section-title ${orbitron.className}`}>
//                 SCHEDULE OVERVIEW
//               </h2>
//               <p className="em-section-subtitle" style={{ color: "#4b5563" }}>
//                 Explore showcase zones designed for partners, sponsors, and
//                 exhibitors to present their solutions to a high-intent audience.
//               </p>
//             </div>

//             <div className="em-stalls-hero">
//               <img
//                 src="/schedule Overview.webp"
//                 alt="Partner stalls at the beach"
//                 className="em-stalls-bg"
//               />
//               <div className="em-stalls-overlay" />
//               <div className="em-stalls-cards">
//                 {stallCards.map((item) => (
//                   <div key={item.title} className="em-stalls-card">
//                     <p className={`em-stalls-title ${orbitron.className}`}>
//                       {item.title}
//                     </p>
//                     <p className="em-stalls-price">{item.price}</p>
//                     <p className="em-stalls-size">{item.size}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </section>

//         <section className="em-section em-build">
//           <div className="em-container em-animate">
//             <div className="em-build-header">
//               <h2 className={`em-section-title ${orbitron.className}`}>
//                 Build smart innovation
//               </h2>
//             </div>

//             <div className="em-build-layout">
//               <div className="em-build-image-wrap">
//                 <img
//                   src="/build.webp"
//                   alt="Build Smart Innovation Challenge"
//                   className="em-build-image"
//                 />
//               </div>
//               <div className="em-build-text">
//                 <p className="em-build-text-strong">
//                   buildsmartinnovation  CREDAI Mangalore Innovation Challenge
//                 </p>
//                 <p>
//                   A platform inviting innovators, startups, and students to
//                   develop impactful, sustainable, and technology-driven
//                   solutions for the real estate and construction sector. The
//                   objective is clear: drive smarter, greener, and more efficient
//                   industry practices.
//                 </p>
//                 <p>
//                   In collaboration with Section Infin-8 Foundation and Mission
//                   UTTHAN.
//                 </p>
//                 <button className="em-btn-secondary">Read more</button>
//               </div>
//             </div>
//           </div>
//         </section>

//         <section id="partners" className="em-section em-partners">
//           <div className="em-container em-animate">
//             <h2 className={`em-section-title ${orbitron.className}`}>
//               OUR PARTNERS
//             </h2>
//             <p className="em-section-subtitle" style={{ color: "#4b5563" }}>
//               A growing community shaping the future. EMERGE 2026 unites
//               founders, investors, creators and students to collaborate and
//               drive meaningful innovation.
//             </p>

//             <div className="em-partners-logos">
//               {partnerLogos.map((src, index) => (
//                 <img
//                   key={src}
//                   src={src}
//                   alt={`Partner ${index + 1}`}
//                   className="em-partner-logo"
//                 />
//               ))}
//             </div>
//           </div>
//         </section>

//         <section className="em-cta">
//           <div className="em-cta-inner em-animate">
//             <h2 className={`em-cta-title ${orbitron.className}`}>
//               SEE YOU WHERE BIG IDEAS MEET BEACHSIDE CHILL.
//             </h2>
//             <p className="em-cta-subtitle">THE BEACHSIDE STARTUP FESTIVAL</p>
//             <p className="em-cta-subtitle">JAN 09  JAN 11, 2026</p>
//             <p className="em-cta-text">
//               Sai Ashraya, Arya Samaj Road, Balmatta, Mangaluru  575003
//             </p>
//           </div>
//         </section>

//         <section id="team" className="em-section em-recap">
//           <div className="em-container em-animate">
//             <h2 className={`em-section-title ${orbitron.className}`}>
//               EMERGE 202425 RECAP
//             </h2>
//             <div className="em-recap-grid">
//               {recapImages.map((src, index) => (
//                 <div key={src} className="em-recap-image-wrap">
//                   <img
//                     src={src}
//                     alt={`Emerge recap ${index + 1}`}
//                     className="em-recap-image"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         <section className="em-video">
//           <div className="em-video-wrapper em-animate">
//             <div className="em-video-card">
//               <img
//                 src="/schedule Overview.webp"
//                 alt="Festival video cover"
//                 className="em-video-bg"
//               />
//               <div className="em-video-tint" />
//               <div className="em-video-play">
//                 <div className="em-video-play-circle">
//                   <div className="em-video-play-icon" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }

