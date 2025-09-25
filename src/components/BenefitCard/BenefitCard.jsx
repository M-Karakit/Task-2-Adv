import React from 'react'
import './BenefitCard.css'

const BenefitCard = ({icon, title, description}) => {
  return (
    <div className='benefit-cards-container'>
      <div className='icon bg-orange-90'><img src={icon} alt="icon" /></div>
      <h2 className='title raleway line-height-130 grey-10'>{title}</h2>
      <p className='description grey-30 line-height-150'>{description}</p>
    </div>
  )
}

export default BenefitCard
