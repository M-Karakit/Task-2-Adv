import React from 'react'
import SectionHeader from '../SectionHeader/SectionHeader'
import BenefitCard from '../BenefitCard/BenefitCard'
import './OurBenefitSection.css'
import Section from '../Section/Section'

const OurBenefitSection = () => {
  const benefitCards = [
    {
      icon: '/assets/imgs/Icon (1).svg',
      title: 'Holistic Learning Approach',
      description: 'Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education.'
    },
    {
      icon: '/assets/imgs/Icon (2).svg',
      title: 'Experienced Educators',
      description: 'Our passionate and qualified teachers create a supportive and stimulating learning environment.'
    },
    {
      icon: '/assets/imgs/Icon (3).svg',
      title: 'Nurturing Environment',
      description: 'We prioritize safety and provide a warm and caring atmosphere for every child.'
    },
    {
      icon: '/assets/imgs/Icon (4).svg',
      title: 'Play-Based Learning',
      description: 'We believe in the power of play to foster creativity, problem-solving skills, and imagination.'
    },
    {
      icon: '/assets/imgs/Icon (6).svg',
      title: 'Individualized Attention',
      description: 'Our small class sizes enable personalized attention, catering to each child unique needs.'
    },
    {
      icon: '/assets/imgs/Icon (5).svg',
      title: 'Parent Involvement',
      description: 'We foster a strong parent-school partnership to ensure seamless communication and collaboration.'
    },
  ]


  return (
    <Section>
        <SectionHeader 
          lable={'Children Deserve Bright Future'} 
          title={'Our Benefits'} 
          subTitle={'With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child future.'}>
        </SectionHeader>

        <div className='benefits-container'>
          {benefitCards.map((card, index) => (
            <BenefitCard 
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
    </Section>
  )
}

export default OurBenefitSection
