import React, { useState, useEffect } from 'react';
import { Signup } from './components/Signup';
import { Login } from './components/Login';
import { BookList } from './components/BookList';
import { BookForm } from './components/BookForm';
import { BookDetail } from './components/BookDetail';
import './App.css';

export function App() {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [selectedBook, setSelectedBook] = useState(null);
    const [refreshBooks, setRefreshBooks] = useState(0);

    const handleLogout = () => {
        setToken(null);
        localStorage.removeItem('token');
        setSelectedBook(null);
    };

    const triggerRefresh = () => {
        setRefreshBooks(prev => prev + 1);
    };

    return (
        <div className="app">
            {!token ? (
                <>
                    <div className="header">
                        <h1>📚 BookReview</h1>
                        <p>Discover, Review, and Share Your Reading Experience</p>
                    </div>
                    <div className="auth-container">
                        <Signup setToken={setToken} />
                        <Login setToken={setToken} />
                    </div>
                </>
            ) : (
                <div className="fade-in">
                    <nav className="nav-header">
                        <div className="nav-title">📚 BookReview</div>
                        <div className="nav-actions">
                            <span className="user-info">Welcome back!</span>
                            <button className="btn btn-danger" onClick={handleLogout}>
                                Logout
                            </button>
                        </div>
                    </nav>
                    
                    <div className="main-content">
                        <div>
                            <BookForm token={token} onBookAdded={triggerRefresh} />
                            <BookList 
                                setSelectedBook={setSelectedBook} 
                                selectedBook={selectedBook}
                                refreshTrigger={refreshBooks}
                            />
                        </div>
                        
                        <div>
                            {selectedBook ? (
                                <BookDetail bookId={selectedBook} token={token} />
                            ) : (
                                <div className="card">
                                    <h3>Select a Book</h3>
                                    <p>Choose a book from the list to see details and reviews</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}