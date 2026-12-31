import React, { useState } from "react";


const StarRating = ({ totalStars = 5, initialRating = 0, onRatingChange }) => {
  const [rating, setRating] = useState(initialRating); // Current rating
  const [hoverRating, setHoverRating] = useState(0); // Rating on hover

  // Handle star click
  const handleClick = (star) => {
    setRating(star);
    onRatingChange(star); // Pass the selected rating to the parent component
  };

  // Handle star hover
  const handleHover = (star) => {
    setHoverRating(star);
  };

  // Handle mouse leave
  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  return (
    <div className="star-rating">
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <span
            key={starValue}
            className={`star ${starValue <= (hoverRating || rating) ? "filled" : ""}`}
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => handleHover(starValue)}
            onMouseLeave={handleMouseLeave}
            style={{ cursor: "pointer" }} // Change cursor to pointer
          >
            ★
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;

