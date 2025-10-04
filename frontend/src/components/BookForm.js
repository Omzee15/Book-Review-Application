import React, { useState } from 'react';

export function BookForm({ token, onBookAdded }) {
    const [form, setForm] = useState({ title: '', author: '', description: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async e => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        
        try {
            const response = await fetch('http://localhost:5000/api/books', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json', 
                    Authorization: `Bearer ${token}` 
                },
                body: JSON.stringify(form)
            });
            
            if (response.ok) {
                setForm({ title: '', author: '', description: '' });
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
                <button className="btn btn-primary" type="submit" disabled={isLoading}>
                    {isLoading ? 'Adding Book...' : 'Add Book'}
                </button>
            </form>
        </div>
    );
}