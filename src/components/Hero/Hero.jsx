import React from 'react'
import './Hero.css'

const Hero = ({stats}) => {
  return (
    <div className='hero-container'>
      <div className='images-container bg-orange-80'>
        <div className='first'><img src="/assets/imgs/Image (1).png" alt="hero-img" /></div>
        <div className='second'><img src="/assets/imgs/Abstract Design.png" alt="hero-img" /></div>
      </div>
      <div className='hero-text-container'>
        <p className='hero-welcome grey-15 line-height-150'>Welcome to Little Learners Academy</p>
        <h1 className='hero-title grey-10 line-height-130 raleway'>Where Young Minds Blossom and <span className='raleway'>Dreams Take Flight.</span> </h1>
        <p className='hero-description grey-20 line-height-150'>Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!</p>
        <div className='sub-container bg-orange-95'>
            {stats.map((stat) => (
                <div className='val-content' key={stat.label}> 
                  <p className='value grey-15 line-height-150'>{stat.value}</p>
                  <p className='lable grey-15 line-height-150'>{stat.label}</p>
                </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero
