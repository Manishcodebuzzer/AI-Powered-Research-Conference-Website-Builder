"use client";
import AboutSection from '@/components/AboutSection'
import CallForPapers from '@/components/CallForPapers'
import Committee from '@/components/Committee'
import ContactSection from '@/components/Contact'
import Countdown from '@/components/Countdown'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import ImportantDates from '@/components/ImportantDates'
import Navbar from '@/components/Navbar'
import RegistrationCTA from '@/components/RegistrationCTA'
import Speakers from '@/components/Speakers'
import Sponsors from '@/components/Sponsors'
import VenueSection from '@/components/VenueSection'
import React from 'react'

const page = () => {


  return (
    <div>
     <Hero/>
     <Countdown/>
     <AboutSection/>
     <ImportantDates/>
     <CallForPapers/>
     <Speakers/>
     <Sponsors/>
     <RegistrationCTA/>
     <VenueSection/>
     <ContactSection/>
    </div>
  )
}
export default page
