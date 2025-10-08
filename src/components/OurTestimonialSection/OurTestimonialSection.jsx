import React, { useState } from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import OurTestimonialCard from '../OurTestimonialCard/OurTestimonialcard'
import './OurTestimonialSection.css'

const OurTestimonialSection = () => {
    const getVisibleCards = () => {
        if (typeof window !== 'undefined' && window.innerWidth <= 992) {
            return 1;
        }
        return 3;
    };

    const visibleCards =  getVisibleCards()
    const testimonialsCards = [
        {
            id: 1,
            avatar: '/assets/imgs/Icon.png',
            name: 'Jennifer B',
            rating: 5,
            comment: 'Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!'
        },
        {
            id: 2,
            avatar: '/assets/imgs/Icon (1).png',
            name: 'David K',
            rating: 4,
            comment: 'Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.'
        },
        {
            id: 3,
            avatar: '/assets/imgs/Icon (2).png',
            name: 'Emily L',
            rating: 5,
            comment: 'My sons social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.'
        },
        {
            id: 4,
            avatar: '/assets/imgs/Icon (2).png',
            name: 'Emily L',
            rating: 3,
            comment: 'My sons social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.'
        },
        {
            id: 5,
            avatar: '/assets/imgs/Icon (2).png',
            name: 'Emily L',
            rating: 2,
            comment: 'My sons social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.'
        },
    ]

    const [currentIndex, setCurrentIndex] = useState(0)
    const totalCards = testimonialsCards.length
    const lastIndex = totalCards > visibleCards ? totalCards - visibleCards : 0

    const goToPrevious = () => {
        const newIndex = Math.max(currentIndex - 1, 0);
        setCurrentIndex(newIndex);
    };

    const goToNext = () => {
        const newIndex = Math.min(currentIndex + 1, lastIndex);
        setCurrentIndex(newIndex);
    };


  return (
    <Section className='testimonial-section'>
        <SectionHeader
            lable={'Their Happy Words 🤗'}
            title={'Our Testimonials'}
            subTitle={'Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally.'}
        />

        <div className="slider-wrapper">
            <div className="slider-viewport">
                <div
                    className="slider-track"
                    style={{ 
                    '--current-index': currentIndex 
                }}>
                    {testimonialsCards.map((card) => (
                    <OurTestimonialCard key={card.id} {...card} />
                    ))}
                </div>
            </div>

        {totalCards > visibleCards && (
          <div className="slider-controls">
            <button
              className="slider-button prev"
              onClick={goToPrevious}
              disabled={currentIndex === 0}
              aria-label="Previous testimonial"
            >
              <img src="/assets/imgs/prev.png" alt="prev" />
            </button>
            <button
              className="slider-button next"
              onClick={goToNext}
              disabled={currentIndex === lastIndex}
              aria-label="Next testimonial"
            >
              <img src="/assets/imgs/next.png" alt="next" />
            </button>
          </div>
        )}
      </div>
    </Section>
  )
}

export default OurTestimonialSection
