import React, { useEffect, useState } from 'react';
import { ReviewForm } from './ReviewForm';
import { StarRating } from './StarRating';
import { API_BASE_URL } from '../config/api';

export function BookDetail({ bookId, token }) {
    const [book, setBook] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchBookAndReviews = async () => {
        setIsLoading(true);
        try {
            const [bookResponse, reviewsResponse] = await Promise.all([
                fetch(`${API_BASE_URL}/books/${bookId}`),
                fetch(`${API_BASE_URL}/reviews/book/${bookId}`)
            ]);
            
            const bookData = await bookResponse.json();
            const reviewsData = await reviewsResponse.json();
            
            setBook(bookData);
            setReviews(reviewsData);
        } catch (error) {
            console.error('Failed to fetch book details:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (bookId) {
            fetchBookAndReviews();
        }
    }, [bookId]);

    const handleNewReview = () => {
        fetchBookAndReviews();
    };

    if (isLoading) {
        return (
            <div className="book-detail">
                <div className="loading">Loading book details</div>
            </div>
        );
    }

    if (!book) {
        return (
            <div className="book-detail">
                <div className="message message-error">
                    Book not found
                </div>
            </div>
        );
    }

    const averageRating = reviews.length > 0 
        ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
        : 'No ratings yet';

    return (
        <div className="book-detail fade-in">
            <h3>{book.title}</h3>
            
            <div className="book-meta">
                <p><strong>Author:</strong> {book.author}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
                    <strong>Average Rating:</strong>
                    {reviews.length > 0 ? (
                        <>
                            <StarRating rating={Math.round(averageRating)} readonly size="medium" />
                            <span className="review-rating">
                                {averageRating}/5 ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
                            </span>
                        </>
                    ) : (
                        <span style={{ color: '#666', fontStyle: 'italic' }}>No ratings yet</span>
                    )}
                </div>
            </div>
            
            {book.description && (
                <div className="book-description">
                    <p>{book.description}</p>
                </div>
            )}
            
            <div className="reviews-section">
                <h4>📝 Reviews</h4>
                
                {reviews.length === 0 ? (
                    <div className="message message-info">
                        No reviews yet. Be the first to review this book!
                    </div>
                ) : (
                    <div>
                        {reviews.map(review => (
                            <div key={review._id} className="review-item">
                                <div className="review-header">
                                    <span className="review-user">👤 {review.user.username}</span>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        <StarRating rating={review.rating} readonly size="small" />
                                        <span className="review-rating">({review.rating}/5)</span>
                                    </div>
                                </div>
                                {review.comment && (
                                    <div className="review-comment">"{review.comment}"</div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
                
                {token && (
                    <ReviewForm 
                        bookId={bookId} 
                        token={token} 
                        onReview={handleNewReview} 
                    />
                )}
            </div>
        </div>
    );
}