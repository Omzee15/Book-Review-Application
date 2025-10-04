import React, { useEffect, useState } from 'react';

export function BookList({ setSelectedBook, selectedBook, refreshTrigger }) {
    const [books, setBooks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchBooks = async () => {
            setIsLoading(true);
            try {
                const response = await fetch('http://localhost:5000/api/books');
                const data = await response.json();
                setBooks(data);
            } catch (error) {
                console.error('Failed to fetch books:', error);
            } finally {
                setIsLoading(false);
            }
        };
        
        fetchBooks();
    }, [refreshTrigger]);

    if (isLoading) {
        return (
            <div className="book-list">
                <h2>📚 Book Library</h2>
                <div className="loading">Loading books</div>
            </div>
        );
    }

    return (
        <div className="book-list">
            <h2>📚 Book Library</h2>
            {books.length === 0 ? (
                <div className="message message-info">
                    No books available yet. Add the first book to get started!
                </div>
            ) : (
                <div>
                    {books.map(book => (
                        <div 
                            key={book._id} 
                            className={`book-item ${selectedBook === book._id ? 'selected' : ''}`}
                            onClick={() => setSelectedBook(book._id)}
                        >
                            <div className="book-title">{book.title}</div>
                            <div className="book-author">by {book.author}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}