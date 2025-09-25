import React from 'react'
import Banner from './Banner/Banner'
import HowItWorks from './HowItWorks/HowItWorks'
import PatientFeedback from './PatientFeedback/PatientFeedback'
import WhyDocNow from './WhyDocNow/WhyDocNow'
import FAQSection from './FAQSection/FAQSection'
import ContactUs from './ContactUs/ContactUs'
import DoctorSection from './DoctorSection/DoctorSection'
import AmbulanceService from './ambulance-service/AmbulanceService'
import Partners from './our-partner/OurPartner'

export default function HomePage() {

  return (
    <div className="flex flex-col">
      {/* Banner Section */}
      <section className="pb-16">
        <Banner />
      </section>
      {/* DoctorSection */}
      <section className="pb-16">
           <DoctorSection />
      </section>
      <section className='pb-16'>
        <AmbulanceService/>
      </section>
      <section className='pb-16'>
        <Partners/>
      </section>

      {/* How It Works Section */}
      <section className="">
        <HowItWorks />
      </section>

       {/* PatientFeedback Section */}
      <section className="mt-16">
        <PatientFeedback/>
      </section>

       {/* WhyDocNow Section */}
      <section className="mt-16">
        <WhyDocNow/>
      </section>

      {/* FAQ Section
      <section className="mt-16">
        <FAQSection/>
      </section> */}

      {/* ContactUs Section */}
      <section className="mt-16">
        <ContactUs/>
      </section>
    </div>
  )
}
