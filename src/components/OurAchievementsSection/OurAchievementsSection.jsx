import React, { useEffect, useState } from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import BaseCard from '../BaseCard/BaseCard'
import Slider from '../Slider/Slider'
import './OurAchievementsSection.css'

const OurAchievementsSection = ({cards}) => {
  const [itemsToShow, setItemsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 992) {
        setItemsToShow(1);
      } else {
        setItemsToShow(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Section className='our-achievements-section'>
        <SectionHeader
            lable={'Our Achievements'}
            title={'Our Awards and Recognitions'}
            subTitle={'Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education. These accolades reflect our teams relentless efforts in creating an exceptional learning environment for our students.'}
        />

        <div className='achievement-cards-slider-container'>
            <Slider
            itemsToShow={itemsToShow}
            gap={"4rem"}
            renderControls={({ handlePrev, handleNext, isPrevDisabled, isNextDisabled, currentIndex}) => (
                <div className='bottom-section'>
                <p className='raleway grey-10 line-height-130'>{cards.length - itemsToShow - currentIndex} More Awards</p>
                <div className='buttons'>
                    <button className='prev' onClick={handlePrev} disabled={isPrevDisabled}>
                    <img src="/assets/imgs/prev.png" alt="prev icon" />
                    </button>
                    <button className='next' onClick={handleNext} disabled={isNextDisabled}>
                    <img src="/assets/imgs/next.png" alt="next icon" />
                    </button>
                </div>
                </div>
            )}
            >
            {cards.map((card, index) => (
                <BaseCard key={index} className='achievement-card'>
                <div className='icon bg-orange-90'><img src={card.icon} alt="icon" /></div>
                <h2 className='title raleway grey-10 line-height-130'>{card.title}</h2>
                <p className='sub-title grey-30 line-height-150'>{card.subTitle}</p>
                </BaseCard>
            ))}
            </Slider>
      </div>
    </Section>
  )
}

export default OurAchievementsSection
