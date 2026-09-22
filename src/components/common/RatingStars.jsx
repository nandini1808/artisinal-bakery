import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating = 5, max = 5, onSelect, readOnly = true, size = 16 }) => {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
      {[...Array(max)].map((_, i) => {
        const starValue = i + 1;
        const isFilled = starValue <= Math.round(rating);

        return (
          <Star
            key={i}
            size={size}
            fill={isFilled ? '#E6A15C' : 'transparent'}
            color={isFilled ? '#E6A15C' : '#D1C7BD'}
            style={{ cursor: readOnly ? 'default' : 'pointer', transition: 'transform 0.1s' }}
            onClick={() => !readOnly && onSelect && onSelect(starValue)}
          />
        );
      })}
    </div>
  );
};

export default RatingStars;
