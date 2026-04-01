"use client"
import React from 'react'
import SectionTitle from '@/components/SectionTitle'
import DatesForm from '@/components/DatesForm'
import VenueForm from '@/components/VenueForm'
import CFPForm from '@/components/CFPForm'
import RegistrationForm from '@/components/RegistrationForm'
import CommitteeForm from '@/components/CommitteeForm'
import BasicInfoForm from '@/components/BasicInfoForm'
import SpeakerForm from '@/components/SpeakerForm'
import SponsorsForm from '@/components/SponsorsForm'
import ContactForm from '@/components/ContactForm'
import HeroForm from '@/components/HeroForm'
const page = () => {
  return (
    <div>
      <section className="py-20 px-6 bg-gray-50 min-h-screen">

<div className="max-w-5xl mx-auto space-y-10">

  <SectionTitle
    title="Manage Conference Content"
    subtitle="Update all website data from here"
  />

  <div className="bg-white p-6 rounded-lg shadow">
    <BasicInfoForm />
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
    <DatesForm />
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
    <VenueForm />
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
    <CFPForm />
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
    <SpeakerForm />
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
    <CommitteeForm/>
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
     <SponsorsForm/>
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
     <ContactForm/>
  </div>

  <div className="bg-white p-6 rounded-lg shadow">
      <HeroForm/>
  </div>


</div>

</section>
      
    </div>
  )
}

export default page
