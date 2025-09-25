import React from 'react'
import OurBenefitSection from '../OurBenefitSection/OurBenefitSection'
import OurTestimonialSection from '../OurTestimonialSection/OurTestimonialSection'
import FaqSection from '../FaqSection/FaqSection'
import NavigateSection from '../NavigateSection/NavigateSection'

const Main = () => {
  return (
    <main>
      <OurBenefitSection></OurBenefitSection>
      <OurTestimonialSection></OurTestimonialSection>
      <FaqSection></FaqSection>
      <NavigateSection></NavigateSection>
    </main>
  )
}

export default Main
