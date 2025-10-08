import React, { useState, Children, cloneElement } from 'react';
import './Slider.css';

const Slider = ({ children, itemsToShow = 3, gap, renderControls}) => {
  const allItems = Children.toArray(children);
  const totalItems = allItems.length;

  const [currentIndex, setCurrentIndex] = useState(0);

  const isPrevDisabled = currentIndex === 0;
  const isNextDisabled = currentIndex >= totalItems - itemsToShow;

  const handlePrev = () => {
    if (!isPrevDisabled) {
      setCurrentIndex(prevIndex => Math.max(0, prevIndex - 1));
    }
  };

  const handleNext = () => {
    if (!isNextDisabled) {
      setCurrentIndex(prevIndex => Math.min(prevIndex + 1, totalItems - itemsToShow));
    }
  };
  
  const totalGapSpace = gap === "0" ? "0px" : `(${itemsToShow - 1} * ${gap})`;
  const itemWidth = `calc((100% - ${totalGapSpace}) / ${itemsToShow})`;

  const translateValue = gap === "0" 
    ? `calc(-${currentIndex} * 100%)`
    : `calc(-${currentIndex} * (${itemWidth} + ${gap}))`;

  return (
    <div className='slider-wrapper'>
      <div className='slider-viewport'>
        <div
          className='slider-track'
          style={{
            gap: gap,
            transform: `translateX(${translateValue})`,
          }}
        >
          {allItems.map((child, index) => (
            <div
              key={index}
              className='slider-item'
              style={{ flex: `0 0 ${itemWidth}` }}
            >
              {cloneElement(child)}
            </div>
          ))}
        </div>
      </div>

      {renderControls && renderControls({ handlePrev, handleNext, isPrevDisabled, isNextDisabled, currentIndex})}
    </div>
  );
};

export default Slider;