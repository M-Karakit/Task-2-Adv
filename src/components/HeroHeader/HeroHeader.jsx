import React from 'react'
import './HeroHeader.css'

const HeroHeader = ({lable, title, subTitle}) => {
  return (
    <header className='hero-header'>
      <div className='hero-content'>
        <div><img src="/assets/imgs/cubes.png" alt="cubes-img" /></div>
        <div className='left'>
            <p className='lable grey-20 line-height-150'>{lable}</p>
            <h1 className='title raleway grey-10 line-height-130'>{title}</h1>
        </div>
        <p className='sub-title grey-20 line-height-150'>{subTitle}</p>
      </div>
    </header>
  )
}

export default HeroHeader
