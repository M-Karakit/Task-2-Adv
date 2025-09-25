import React from 'react'
import './Footer.css'

const Footer = ({info = [], columns = [], socialIcons = []}) => {
  return (
    <footer>
      <div className='footer-container'>
        <div className='top'>
            <div className='left-side'>
                <div className='logo'><img src="/assets/imgs/Logo.svg" alt="logo" /></div>
                <p className='description grey-30 line-height-150'>We believe in the power of play to foster creativity, problem-solving skills, and imagination.</p>
                <div className='info-list'>
                    {info.map((item, index) => (
                        <div key={index} className='info-item'>
                            <div className='icon bg-orange-97'><img src={item.icon} alt={`${item.text} icon`} /></div>
                            <p className='info-text grey-15 line-height-150'>{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className='right-side'>
                {columns.map((column, index) => (
                <div key={index} className='footer-column'>
                    <h2 className='title grey-15 line-height-150'>{column.title}</h2>
                    <ul>
                    {column.links.map((link, linkIndex) => (
                        <li className='grey-20 line-height-150' key={linkIndex}>{link}</li>
                    ))}
                    </ul>
                </div>
                ))}
          </div>
        </div>
        <div className='bottom'>
            <div className='middle'>
                <div className='terms'>
                    <p className='grey-20 line-height-150'>Terms of Service</p>
                    <p className='grey-20 line-height-150 padding-x'>Privacy Policy</p>
                    <p className='grey-20 line-height-150'>Cookie Policy</p>
                </div>
                <div className='social'>
                    {socialIcons.map((socIcon, index) => (
                    <div key={index} className='social-icons bg-orange-90'>
                        <img src={socIcon.icon} alt="social-icon" />
                    </div>
                    ))}
                </div>
            </div>
            <p className='copyright grey-40 line-height-150'>Copyright © [2023] Little Learners Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
