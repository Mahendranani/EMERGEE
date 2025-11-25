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

const page = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Logo />
      <EmergeAboutSection />
      <FestivalMatters />
      <ScheduleOverview />
      <BuildSmartCard />
      <PriceOverview />
      <Partners />
      <Sponsors />
      <BeachsideChillBanner />
      <EmergeRecap />
      <MeetOurTeam />
      <Footer />
    </main>
  )
}

export default page