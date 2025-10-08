import React, { useState } from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import './OurRoomsGallerySection.css'
import BaseCard from '../BaseCard/BaseCard'


const OurRoomsGallerySection = ({galleries, items}) => {

    const [currentIndexes, setCurrentIndexes] = useState(items.map(() => 0));
    const [activeFilter, setActiveFilter] = useState('All');
    
    const handlePrev = (cardIndex) => {
        setCurrentIndexes(prev => 
            prev.map((index, i) => i === cardIndex ? Math.max(0, index - 1) : index)
        );
    };

    const handleNext = (cardIndex) => {
    setCurrentIndexes(prev => 
        prev.map((index, i) => 
            i === cardIndex ? Math.min(index + 1, Math.max(0, items[cardIndex].img.length - (window.innerWidth <= 992 ? 1 : 4))) : index
        )
    );
};

    const filteredItems = activeFilter && activeFilter !== 'All' ? items.filter(item => item.title === activeFilter) : items;

    
  return (
    <Section className='our-rooms-gallery-section'>
        <SectionHeader
            lable={'Our Gallery'}
            title={'Our Rooms Gallery'}
            subTitle={'Step into our Gallery and immerse yourself in a visual journey of cherished moments and unforgettable experiences at our kindergarten school.'}
        />

        <div className='galleries'>
            {galleries.map((gallery, index) => (
                <div className={`gallery ${activeFilter === gallery.name ? 'active' : ''}`} 
                    key={index}
                    onClick={() => setActiveFilter(activeFilter === gallery.name ? null : gallery.name)}>
                    <p className='gallery-name grey-10 line-height-130'>{gallery.name}</p>
                </div>
            ))}
        </div>

        
            <div className='gallery-container'>
                {filteredItems.map((item, index) => (
                    <BaseCard key={index} className='gallery-card'>
                        <div className='gallery-img'>
                            <div 
                                className='image-track'
                                style={{ transform: `translateX(calc(-${currentIndexes[index]} * ${window.innerWidth <= 992 ? 'calc(100% + 2rem)' : '(25% + 1rem)'}))` }}
                            >
                                {item.img.map((image, imgIndex) => (
                                    <img key={imgIndex} src={image} alt="gallery-image" />
                                ))}
                            </div>
                        </div>
                        <div className='middle-items'>
                            <h1 className='title raleway grey-10 line-height-130'>{item.title}</h1>
                            <div className='buttons'>
                                <button 
                                    className='prev' 
                                    onClick={() => handlePrev(index)}
                                    disabled={currentIndexes[index] === 0}
                                >
                                    <img src="/assets/imgs/prev.png" alt="prev-icon" />
                                </button>
                                <button 
                                    className='next' 
                                    onClick={() => handleNext(index)}
                                    disabled={currentIndexes[index] >= item.img.length - (window.innerWidth <= 992 ? 1 : 4)}
                                >
                                    <img src="/assets/imgs/next.png" alt="next-icon" />
                                </button>
                            </div>
                        </div>
                        <p className='sub-title grey-30 line-height-150'>{item.subTitle}</p>
                    </BaseCard>
                ))}
            </div>
    </Section>
  )
}

export default OurRoomsGallerySection
