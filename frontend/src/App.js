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
    const [isLoginMode, setIsLoginMode] = useState(false); // New state for toggling

    const handleLogout = () => {
        setToken(null);
        localStorage.removeItem('token');
        setSelectedBook(null);
    };

    const triggerRefresh = () => {
        setRefreshBooks(prev => prev + 1);
    };

    const toggleAuthMode = () => {
        setIsLoginMode(!isLoginMode);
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
                        <div className="auth-form-container">
                            {isLoginMode ? (
                                <Login setToken={setToken} />
                            ) : (
                                <Signup 
                                    setToken={setToken} 
                                    onSignupSuccess={() => setIsLoginMode(true)}
                                />
                            )}
                        </div>
                        
                        <div className="auth-toggle">
                            <p>
                                {isLoginMode ? (
                                    <>
                                        Don't have an account?{' '}
                                        <button 
                                            className="btn-link" 
                                            onClick={toggleAuthMode}
                                        >
                                            Sign Up
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        Already have an account?{' '}
                                        <button 
                                            className="btn-link" 
                                            onClick={toggleAuthMode}
                                        >
                                            Login
                                        </button>
                                    </>
                                )}
                            </p>
                        </div>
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