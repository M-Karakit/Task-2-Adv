import React from 'react'
import HeroHeader from '../../components/HeroHeader/HeroHeader'
import OurSpecialFeatureSection from '../../components/OurSpecialFeatureSection/OurSpecialFeatureSection'
import StudentLearnSection from '../../components/StudentLearnSection/StudentLearnSection'
import { academicCards, studentsData, galleries, galleryCard } from '../../Data/AcademicPageData/AcademicPageData'
import OurRoomsGallerySection from '../../components/OurRoomsGallerySection/OurRoomsGallerySection'

const Academics = () => {
  return (
    <div>
      <HeroHeader 
        lable={'Academics'}
        title={'Nurturing Young Minds for Success'}
        subTitle={'Welcome to our Academics page, where we take pride in providing a comprehensive and stimulating educational experience for your child. Our kindergarten schools academic program is thoughtfully designed to foster a love for learning while building a strong foundation of essential skills and knowledge. From language arts and mathematics to science and social studies, our curriculum is carefully crafted to spark curiosity and encourage active exploration.'}
      />
      <OurSpecialFeatureSection cards={academicCards} />
      <StudentLearnSection cards={studentsData} />
      <OurRoomsGallerySection galleries={galleries} items={galleryCard}/>
    </div>
  )
}

export default Academics
