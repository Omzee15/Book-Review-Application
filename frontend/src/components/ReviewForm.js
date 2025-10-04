import React, { useState } from 'react';

export function ReviewForm({ bookId, token, onReview }) {
    const [form, setForm] = useState({ rating: 5, comment: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async e => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        
        try {
            const response = await fetch(`http://localhost:5000/api/reviews/book/${bookId}`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json', 
                    Authorization: `Bearer ${token}` 
                },
                body: JSON.stringify(form)
            });
            
            if (response.ok) {
                setForm({ rating: 5, comment: '' });
                setMessage('Review added successfully! 🎉');
                onReview();
                
                // Clear success message after 3 seconds
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Failed to add review. Please try again.');
            }
        } catch (error) {
            setMessage('Network error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card" style={{ marginTop: '25px' }}>
            <h5>✨ Add Your Review</h5>
            {message && (
                <div className={`message ${message.includes('successfully') ? 'message-success' : 'message-error'}`}>
                    {message}
                </div>
            )}
            <form className="form" onSubmit={handleSubmit}>
                <div className="rating-input">
                    <label htmlFor="rating">Rating:</label>
                    <input 
                        id="rating"
                        className="form-input"
                        type="number" 
                        min="1" 
                        max="5" 
                        value={form.rating} 
                        onChange={e => setForm({ ...form, rating: parseInt(e.target.value) })}
                    />
                    <span>⭐ out of 5</span>
                </div>
                <div className="form-group">
                    <textarea 
                        className="form-input form-textarea"
                        placeholder="Share your thoughts about this book..." 
                        value={form.comment} 
                        onChange={e => setForm({ ...form, comment: e.target.value })}
                        style={{ minHeight: '80px' }}
                    />
                </div>
                <button className="btn btn-primary" type="submit" disabled={isLoading}>
                    {isLoading ? 'Submitting Review...' : 'Submit Review'}
                </button>
            </form>
        </div>
    );
}