'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import EventTypes from '@/components/EventTypes'
import Calculator from '@/components/calculator'
import Portfolio from '@/components/Portfolio'
import FAQ from '@/components/FAQ'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import type { CalculatorState } from '@/components/calculator/types'

export default function HomePage() {
  const [contactPrefill, setContactPrefill] = useState<CalculatorState | null>(null)

  const handleCalculatorContact = (data: CalculatorState) => {
    setContactPrefill(data)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <EventTypes />
        <Calculator onOpenContact={handleCalculatorContact} />
        <Portfolio />
        <About />
        <FAQ />
        <Contact prefillData={contactPrefill} />
      </main>
      <Footer />
    </>
  )
}
