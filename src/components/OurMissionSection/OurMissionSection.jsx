import BaseCard from '../BaseCard/BaseCard'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import './OurMissionSection.css'


const OurMissionSection = ({cards}) => {
  return (
    <Section className='our-mission-section'>
        <SectionHeader 
            lable={'Mission & Visions'}
            title={'Our Mission & Visions'}
            subTitle={'We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth.'}
        />
            <div className='container'>
              {cards.map((card, index) => (
                <BaseCard key={index} className='our-mission-card'>
                    <div className='card-header'>
                        <h2 className='title raleway gray-10 line-height-130'>{card.title}</h2>
                        <div><img src={card.icon} alt="icon" /></div>
                    </div>
                    <p className='sub-title grey-20 line-height-150'>{card.subTitle}</p>
                </BaseCard>
              ))}
            </div>
    </Section>
  )
}

export default OurMissionSection
