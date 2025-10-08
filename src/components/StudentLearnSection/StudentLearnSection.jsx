import React from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import BaseCard from '../BaseCard/BaseCard'
import './StudentLearnSection.css'

const StudentLearnSection = ({cards}) => {
  return (
    <Section className='student-learn-section'>
        <SectionHeader 
            lable={'Our Features'}
            title={'What Students Learn'}
            subTitle={'At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include'}
        />

        <div className='student-learn-cards'>
            {cards.map((card, index) => (
                <BaseCard key={index} className="student-learn-card">
                    <div className='middle bg-orange-95'></div>
                    <div className='student-img'><img src={card.img} alt="" /></div>
                    <h2 className='title raleway grey-10 line-height-130'>{card.title}</h2>
                    <p className='sub-title grey-30 line-height-150'>{card.subTitle}</p>
                </BaseCard>
            ))}
        </div>

    </Section>
  )
}

export default StudentLearnSection
