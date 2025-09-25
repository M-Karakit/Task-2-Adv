import React, { useState } from 'react'
import './FaqItem.css'

const FaqItem = ({ question, answer, isOpen, onToggle }) => {
    const itemClassName = `faq-item ${isOpen ? 'open' : ''}`;

  return (
    <div className={itemClassName}>
      <div className='faq-header' onClick={onToggle}>
        <h3>{question}</h3>
        <div className='icon bg-orange-97'>
          <img 
            src={isOpen ? '/assets/imgs/minus-icon.svg' : '/assets/imgs/plus-icon.svg'} 
            alt={isOpen ? "Collapse answer" : "Expand answer"} 
            className="accordion-icon-img" 
          />
        </div>
      </div>

      {isOpen && answer &&(
        <div className='faq-answer'>
          <p className='grey-20 line-height-150'>{answer}</p>
        </div>
      )}
    </div>
  )
}

export default FaqItem
