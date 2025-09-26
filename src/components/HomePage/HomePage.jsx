import React from 'react'
import Banner from './Banner/Banner'
import HowItWorks from './HowItWorks/HowItWorks'
import PatientFeedback from './PatientFeedback/PatientFeedback'
import WhyDocNow from './WhyDocNow/WhyDocNow'
// import FAQSection from './FAQSection/FAQSection'
// import ContactUs from './ContactUs/ContactUs'
import DoctorSection from './DoctorSection/DoctorSection'
import AmbulanceService from './ambulance-service/AmbulanceService'
import Partners from './our-partner/OurPartner'
import CounDwon from './CounDwon/CounDwon'
// import ContactUs from './ContactUs/ContactUs'

export default function HomePage() {

  return (
    <div className="flex flex-col">
      {/* Banner Section */}
      <section className="pb-16">
        <Banner />
      </section>
      <CounDwon/>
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
      

       {/* WhyDocNow Section */}
      <section className="mt-24">
        <WhyDocNow/>
      </section>

      <section className="mt-16">
        <PatientFeedback/>
      </section>

      {/* FAQ Section
      <section className="mt-16">
        <FAQSection/>
      </section> */}

      {/* ContactUs Section */}
      <section className="mt-16">
        {/* <ContactUs/> */}
      </section>
    </div>
  )
}
