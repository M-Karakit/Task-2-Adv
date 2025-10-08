import React from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import BaseCard from '../BaseCard/BaseCard'
import './OurMemberSection.css'

const OurMemberSection = ({cards}) => {
  return (
    <Section className='our-member-section'>
        <SectionHeader 
            lable={'Our Teachers With Experties'}
            title={'Our Team Members'}
            subTitle={'At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere, encouraging curiosity, instilling confidence, and fostering a love for learning.'}
        />

        <div className='container'>
            {cards.map((card, index) => (
                <BaseCard key={index} className='our-member-card'>
                    <div className='card-header'>
                        <div className='name-avatar'>
                            <div><img src={card.avatar} alt="avatar" /></div>
                            <h2 className='person-name raleway grey-20 line-height-150'>{card.name}</h2>
                        </div>
                        <div className='icon bg-orange-90'><img src={card.icon} alt="icon" /></div>
                    </div>
                    <div className='card-content bg-orange-97'>
                        <h3 className='qualification grey-20 line-height-150'>{card.qualification}</h3>
                        <p className='description grey-20 line-height-150'>{card.description}</p>
                    </div>
                </BaseCard>
            ))}
        </div>
    </Section>
  )
}

export default OurMemberSection
