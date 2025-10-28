import React, { useState } from 'react';
import './Register.css';

function Register({ onNavigateToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8000/api/register/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password, email }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage('Registration successful! You can now log in.');
      } else {
        let errorMessage = 'Registration failed.';
        if (data.username) {
          errorMessage = `Username: ${data.username[0]}`;
        } else if (data.password) {
          errorMessage = `Password: ${data.password[0]}`;
        } else if (data.email) {
          errorMessage = `Email: ${data.email[0]}`;
        }
        setMessage(errorMessage);
      }
    } catch (error) {
      console.error('Error registering:', error);
      setMessage('An error occurred during registration.');
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Register</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Register</button>
      </form>
      {message && <p className="register-message">{message}</p>}
      <p className="register-navigation-link">
        Already have an account?{' '}
        <button onClick={onNavigateToLogin} style={{ background: 'none', border: 'none', color: 'blue', textDecoration: 'underline', cursor: 'pointer' }}>
          Login
        </button>
      </p>
    </div>
  );
}

export default Register;
