import React, { useState } from 'react';
import { API_BASE_URL } from '../config/api';
import { StarRating } from './StarRating';

export function BookForm({ token, onBookAdded }) {
    const [form, setForm] = useState({ 
        title: '', 
        author: '', 
        description: '',
        rating: 0,
        reviewComment: ''
    });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async e => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        
        try {
            // First, create the book
            const bookResponse = await fetch(`${API_BASE_URL}/books`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json', 
                    Authorization: `Bearer ${token}` 
                },
                body: JSON.stringify({
                    title: form.title,
                    author: form.author,
                    description: form.description
                })
            });
            
            if (bookResponse.ok) {
                const newBook = await bookResponse.json();
                
                // If user provided a rating, create an initial review
                if (form.rating > 0) {
                    await fetch(`${API_BASE_URL}/reviews/book/${newBook._id}`, {
                        method: 'POST',
                        headers: { 
                            'Content-Type': 'application/json', 
                            Authorization: `Bearer ${token}` 
                        },
                        body: JSON.stringify({
                            rating: form.rating,
                            comment: form.reviewComment || `Initial rating: ${form.rating}/5 stars`
                        })
                    });
                }
                
                setForm({ 
                    title: '', 
                    author: '', 
                    description: '',
                    rating: 0,
                    reviewComment: ''
                });
                setMessage('Book added successfully! 🎉');
                if (onBookAdded) onBookAdded();
                
                // Clear success message after 3 seconds
                setTimeout(() => setMessage(''), 3000);
            } else {
                setMessage('Failed to add book. Please try again.');
            }
        } catch (error) {
            setMessage('Network error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card" style={{ marginBottom: '30px' }}>
            <h2>➕ Add New Book</h2>
            {message && (
                <div className={`message ${message.includes('successfully') ? 'message-success' : 'message-error'}`}>
                    {message}
                </div>
            )}
            <form className="form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <input 
                        className="form-input"
                        type="text"
                        placeholder="Book Title" 
                        value={form.title} 
                        onChange={e => setForm({ ...form, title: e.target.value })}
                        required
                    />
                </div>
                <div className="form-group">
                    <input 
                        className="form-input"
                        type="text"
                        placeholder="Author" 
                        value={form.author} 
                        onChange={e => setForm({ ...form, author: e.target.value })}
                        required
                    />
                </div>
                <div className="form-group">
                    <textarea 
                        className="form-input form-textarea"
                        placeholder="Book Description" 
                        value={form.description} 
                        onChange={e => setForm({ ...form, description: e.target.value })}
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label className="form-label">⭐ Your Rating (Optional)</label>
                    <StarRating 
                        rating={form.rating}
                        onRatingChange={(rating) => setForm({ ...form, rating })}
                        size="large"
                    />
                </div>
                
                {form.rating > 0 && (
                    <div className="form-group">
                        <textarea 
                            className="form-input form-textarea"
                            placeholder="Share your thoughts about this book (optional)..." 
                            value={form.reviewComment} 
                            onChange={e => setForm({ ...form, reviewComment: e.target.value })}
                            style={{ minHeight: '80px' }}
                        />
                    </div>
                )}
                
                <button className="btn btn-primary" type="submit" disabled={isLoading}>
                    {isLoading ? 'Adding Book...' : 'Add Book'}
                </button>
            </form>
        </div>
    );
}