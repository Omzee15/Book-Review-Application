import React, { useState } from 'react';
import { API_BASE_URL } from '../config/api';

export function Login({ setToken }) {
    const [form, setForm] = useState({ username: '', password: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async e => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            
            const data = await response.json();
            console.log('Login response:', data); // Debug log
            
            if (response.ok && data.token) {
                setToken(data.token);
                localStorage.setItem('token', data.token);
                setMessage(''); // Clear any error messages
            } else {
                setMessage(data.error || 'Login failed');
            }
        } catch (error) {
            console.error('Login error:', error); // Debug log
            setMessage('Network error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>🔑 Welcome Back</h2>
            {message && (
                <div className="message message-error">
                    {message}
                </div>
            )}
            <form className="form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <input 
                        className="form-input"
                        type="text"
                        placeholder="Username" 
                        value={form.username}
                        onChange={e => setForm({ ...form, username: e.target.value })}
                        required
                    />
                </div>
                <div className="form-group">
                    <input 
                        className="form-input"
                        type="password" 
                        placeholder="Password" 
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        required
                    />
                </div>
                <button className="btn btn-primary" type="submit" disabled={isLoading}>
                    {isLoading ? 'Logging in...' : 'Login'}
                </button>
            </form>
        </div>
    );
}