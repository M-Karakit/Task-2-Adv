import React from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import './NavigateSection.css'
import NavigateCard from '../NavigateCard/NavigateCard'

const NavigateSection = () => {
    const navigateCard = [
        {
            id: 1,
            title: 'About Us',
            subTitle: 'Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education'
        },
        {
            id: 2,
            title: 'Academics',
            subTitle: 'Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.'
        },
        {
            id: 3,
            title: 'Student Life',
            subTitle: 'Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.'
        },
        {
            id: 4,
            title: 'Admissions',
            subTitle: 'Learn about our Enrollment Process and how to secure your childs place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.'
        },
    ]

  return (
    <Section>
      <SectionHeader
        lable={'Explore More'}
        title={'Navigate through our Pages'}
        subTitle={'Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school'}
      />

      <div className='navigate-cards-container'>
        {navigateCard.map(card => (
            <NavigateCard
                key={card.id}
                title={card.title}
                subTitle={card.subTitle}
            />
        ))}
      </div>

    </Section>

  )
}

export default NavigateSection
