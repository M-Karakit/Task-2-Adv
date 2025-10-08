import React from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import BaseCard from '../BaseCard/BaseCard'
import './OurHistorySection.css'

const OurHistorySection = ({cards, contents}) => {
  return (
    <Section>
        <SectionHeader
            lable={'Our Progressive Journey'}
            title={'Our History'}
            subTitle={'Founded with a passion for early education in 2005, our kindergarten school boasts a rich history of empowering young learners to reach their potential through innovative teaching methods and a supportive learning environment'}
        />

        <BaseCard className='our-history-card'>
            <div className='container'>
                {cards.map((card, index) => (
                    <div key={index} className='history-item'>
                        <BaseCard className='our-history-item'>
                            <div><img src={card.img} alt="cube-img" /></div>
                            <p className='raleway grey-10 line-height-130'>{card.year}</p>
                        </BaseCard>
                        
                        <div className='text-content'>
                            <h3 className='raleway grey-10 line-height-130'>{contents[index]?.title}</h3>
                            <p className='grey-20 line-height-150'>{contents[index]?.subTitle}</p>
                        </div>
                    </div>
                ))}
            </div>
        </BaseCard>
    </Section>
  )
}

export default OurHistorySection
