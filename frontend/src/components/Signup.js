import React, { useState } from 'react';
import { API_BASE_URL } from '../config/api';

export function Signup({ setToken, onSignupSuccess }) {
    const [form, setForm] = useState({ username: '', password: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async e => {
        e.preventDefault();
        setIsLoading(true);
        setMessage('');
        
        try {
            const response = await fetch(`${API_BASE_URL}/auth/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            
            const data = await response.json();
            
            if (response.ok) {
                setMessage('Account created successfully! Redirecting to login...');
                setForm({ username: '', password: '' });
                
                // Automatically switch to login after 2 seconds
                setTimeout(() => {
                    if (onSignupSuccess) onSignupSuccess();
                }, 2000);
            } else {
                setMessage(data.error || 'Failed to create account');
            }
        } catch (error) {
            setMessage('Network error. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="card">
            <h2>🚀 Create Account</h2>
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
                    {isLoading ? 'Creating Account...' : 'Create Account'}
                </button>
            </form>
        </div>
    );
}