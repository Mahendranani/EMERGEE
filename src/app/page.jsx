'use client'

import { Hero } from '@/components/Hero'
import Logo from '@/components/Logo'
import Navbar from '@/components/Navbar'
import EmergeAboutSection from '@/components/About'
import React from 'react'
import FestivalMatters from '@/components/FestiveMatters'
import ScheduleOverview from '@/components/ScheduleOverview'
import BuildSmartCard from '@/components/Innovation'
import PriceOverview from '@/components/PriceOverview'
import Partners from '@/components/Partners'
import BeachsideChillBanner from '@/components/BeachsideChillBanner'
import EmergeRecap from '@/components/Recap'
import MeetOurTeam from '@/components/Team'
import Footer from '@/components/Footer'
import Sponsors from '@/components/Sponsors'
import ScrollFadeIn from '@/components/ScrollFadeIn'
import BackToTop from '@/components/BackToTop'
import ScrollProgress from '@/components/ScrollProgress'

const page = () => {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <Hero />

      <ScrollFadeIn delay={100}>
        <Logo />
      </ScrollFadeIn>

      <section id="about">
        <ScrollFadeIn delay={150}>
          <EmergeAboutSection />
        </ScrollFadeIn>
      </section>

      <ScrollFadeIn delay={100}>
        <FestivalMatters />
      </ScrollFadeIn>

      <ScrollFadeIn delay={150}>
        <ScheduleOverview />
      </ScrollFadeIn>

      <ScrollFadeIn delay={100}>
        <BuildSmartCard />
      </ScrollFadeIn>

      <ScrollFadeIn delay={150}>
        <PriceOverview />
      </ScrollFadeIn>

      <section id="partners">
        <ScrollFadeIn delay={100}>
          <Partners />
        </ScrollFadeIn>
      </section>

      <section id="sponsors">
        <ScrollFadeIn delay={100}>
          <Sponsors />
        </ScrollFadeIn>
      </section>

      <ScrollFadeIn delay={150}>
        <BeachsideChillBanner />
      </ScrollFadeIn>

      <ScrollFadeIn delay={100}>
        <EmergeRecap />
      </ScrollFadeIn>

      <section id="team">
        <ScrollFadeIn delay={100}>
          <MeetOurTeam />
        </ScrollFadeIn>
      </section>

      <Footer />
      <BackToTop />
    </main>
  )
}

export default page