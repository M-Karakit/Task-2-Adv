import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import BaseCard from '../BaseCard/BaseCard'
import './OurSpecialFeatureSection.css'

const OurSpecialFeatureSection = ({cards}) => {
  return (
    <Section className='our-special-feature-section'>
        <SectionHeader 
            lable={'Our Features'}
            title={'Our Special Features'}
            subTitle={'Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!'}
        />

        <div className='our-special-feature-cards'>
            {cards.map((card, index) => (
                <BaseCard key={index} className="our-special-feature-card">
                    <div className='academic-icon bg-orange-90'><img src={card.icon} alt="icon" /></div>
                    <h1 className='title raleway grey-10 line-height-130'>{card.title}</h1>
                    <p className='sub-title grey-30 line-height-150'>{card.subTitle}</p>
                </BaseCard>
            ))}
        </div>
    </Section>
  )
}

export default OurSpecialFeatureSection
