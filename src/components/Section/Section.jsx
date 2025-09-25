import React from 'react'
import './Section.css'

const Section = ({children}) => {
  return (
    <section className='white-space'>
        {children}
    </section>
  )
}

export default Section
