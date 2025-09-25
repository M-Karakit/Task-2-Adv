import React from 'react'
import './NavigateCard.css'

const NavigateCard = ({title, subTitle}) => {
  return (
    <div className='navigate-card'>
      <h1 className='title raleway grey-10 line-height-130'>{title}</h1>
      <div className='line'><img src="/assets/imgs/Container.png" alt="" /></div>
      <p className='subtitle grey-30 line-height-150'>{subTitle}</p>
      <button className='btn bg-orange-90'>Learn More <img src="/assets/imgs/arrow.svg" alt="arrow" /></button>
    </div>
  )
}

export default NavigateCard
