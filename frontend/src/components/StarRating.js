import React, { useState } from 'react';

export function StarRating({ rating, onRatingChange, size = 'medium', readonly = false }) {
    const [hoveredRating, setHoveredRating] = useState(0);
    
    const sizes = {
        small: '1.2rem',
        medium: '1.5rem',
        large: '2rem'
    };
    
    const starStyle = {
        fontSize: sizes[size],
        cursor: readonly ? 'default' : 'pointer',
        color: '#ffc107',
        marginRight: '2px',
        transition: 'all 0.2s ease'
    };
    
    const handleStarClick = (value) => {
        if (!readonly && onRatingChange) {
            onRatingChange(value);
        }
    };
    
    const handleStarHover = (value) => {
        if (!readonly) {
            setHoveredRating(value);
        }
    };
    
    const handleMouseLeave = () => {
        if (!readonly) {
            setHoveredRating(0);
        }
    };
    
    const displayRating = hoveredRating || rating;
    
    return (
        <div className="star-rating" onMouseLeave={handleMouseLeave}>
            {[1, 2, 3, 4, 5].map((value) => (
                <span
                    key={value}
                    style={{
                        ...starStyle,
                        color: value <= displayRating ? '#ffc107' : '#e0e0e0'
                    }}
                    onClick={() => handleStarClick(value)}
                    onMouseEnter={() => handleStarHover(value)}
                >
                    ★
                </span>
            ))}
            {!readonly && (
                <span style={{ marginLeft: '10px', fontSize: '0.9rem', color: '#666' }}>
                    {displayRating > 0 ? `${displayRating}/5 stars` : 'Click to rate'}
                </span>
            )}
        </div>
    );
}