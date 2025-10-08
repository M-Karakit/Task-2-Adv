import React from 'react'
import './Section.css'

const Section = ({children, className = ''}) => {
  return (
    <section className={`white-space ${className}`}>
        {children}
    </section>
  )
}

export default Section
