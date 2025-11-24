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
    </main>
  )
}

export default page