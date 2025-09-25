import React from 'react'
import './Banner.css'

const Banner = () => {
  return (
    <div className='banner bg-orange-90'>
      <div className='content'>
        <img className='abs-3' src="/assets/imgs/Abstract Design (2).png" alt="" />
        <img className='abs-1' src="/assets/imgs/Abstract Design.svg" alt="" />
        <p className='grey-15 line-height-150'>Admission is Open, Grab your seat now</p>
        <img src="/assets/imgs/arrow.svg" alt="arrow" />
        <img className='abs-2' src="/assets/imgs/Abstract Design (1).svg" alt="" />
        <img className='abs-4' src="/assets/imgs/Abstract Design (3).png" alt="" />
      </div>
    </div>
  )
}

export default Banner
