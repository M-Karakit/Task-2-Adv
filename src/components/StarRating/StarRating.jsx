import React from 'react'
import './StarRating.css'

const StarRating = ({rating = 0, maxStars = 5}) => {

  const stars = Array.from({ length: maxStars }, (_, index) => {
        const starNumber = index + 1;
        const isFilled = starNumber <= rating;

        return (
            <div key={index} className="star-wrapper">
                <img
                    src="/assets/imgs/Shape.png"
                    alt="Star"
                    className={`star ${isFilled ? 'star-filled' : 'star-empty'}`}
                />
            </div>
        );
    });

    return (
        <div className={'star-rating'}>
            {stars}
        </div>
    );
}

export default StarRating
