import React from 'react'
import StarRating from '../StarRating/StarRating'
import './OurTestimonialCard.css'

const OurTestimonialCard = ({avatar, name, rating, comment}) => {
  return (
    <div className='testimonial-card'>
      <div className='avatar bg-orange-97'>
        <img src={avatar} alt="avatar" />
      </div>
      <h2 className='name grey-20 line-height-150'>{name}</h2>
      <StarRating rating={rating}></StarRating>
      <p className='comment grey-20 line-height-150'>{comment}</p>
    </div>
  )
}

export default OurTestimonialCard
