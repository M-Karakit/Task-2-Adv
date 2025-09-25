import React, { useState } from 'react'
import Section from '../Section/Section'
import SectionHeader from '../SectionHeader/SectionHeader'
import FaqItem from '../FaqItem/FaqItem'
import './FaqSection.css'

const FaqSection = () => {

    const [openId, setOpenId] = useState(null);

    const data = [
        {
            id: 1,
            question: 'What are the school hours at Little Learners Academy?',
            answer: 'Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.'
        },
        {
            id: 2,
            question: 'Is there a uniform policy for students?',
        },
        {
            id: 3,
            question: 'What extracurricular activities are available for students?',
        },
        {
            id: 4,
            question: 'What extracurricular activities are available for students?',
        },
        {
            id: 5,
            question: 'How do you handle food allergies and dietary restrictions?',
        },
        {
            id: 6,
            question: 'What is the teacher-to-student ratio at Little Learners Academy?',
        },
        {
            id: 7,
            question: 'How do you handle discipline and behavior management?',
        },
        {
            id: 8,
            question: 'How do I apply for admission to Little Learners Academy?',
        },
        
    ]
  return (
    <Section>
        <SectionHeader
            lable={'Solutions For The Doubts'}
            title={'Frequently Asked Questions'}
            subTitle={'Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child education.'}
        >
        </SectionHeader>
        <div className='faq-cards-container'>
            {data.map(d => (
                <FaqItem 
                    key={d.id}
                    question={d.question}
                    answer={d.answer}
                    isOpen={openId === d.id}
                    onToggle={() => setOpenId(openId === d.id ? null : d.id)}
                />
            ))}
        </div>
    </Section>
  )
}

export default FaqSection
