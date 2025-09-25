import React from 'react'
import './SectionHeader.css'

const SectionHeader = ({lable, title, subTitle}) => {
  return (
    <div className='header-container'>
      <div className='lable'><p className='grey-20 line-height-150'>{lable}</p></div>
      <h1 className='title raleway grey-10 line-height-130'>{title}</h1>
      <p className='sub-title grey-20 line-height-150'>{subTitle}</p>
    </div>
  )
}

export default SectionHeader
