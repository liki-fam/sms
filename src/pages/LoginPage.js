import React, { useState } from 'react';
import usersData from '../data/users.json';
import './LoginPage.css';
import MatrixBackground from '../components/MatrixBackground';

const LoginPage = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = () => {
    const user = usersData.find(u => u.id === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError('Invalid username or password');
    }
  };

  const handleSignUp = () => {
    if (!username || !password || !email) {
      setError('All fields are required');
      return;
    }

    const existingUser = usersData.find(u => u.id === username);
    if (existingUser) {
      setError('Username already exists');
      return;
    }

    const newUser = {
      id: username,
      password: password,
      email: email,
      role: 'User'
    };

    // In a real app, this would be an API call
    usersData.push(newUser);
    localStorage.setItem('usersData', JSON.stringify(usersData));

    setSuccess('Account created successfully! Please login.');
    setError('');
    setIsSignUp(false);
    setUsername('');
    setPassword('');
    setEmail('');
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <MatrixBackground />
      <div className="form-container" style={{ position: 'relative', zIndex: 1 }}>
        <form className="form" onSubmit={(e) => { e.preventDefault(); isSignUp ? handleSignUp() : handleLogin(); }}>
          <div className="form-title">
            <span>{isSignUp ? 'create your' : 'sign in to your'}</span>
          </div>
          <div className="title-2">
            <span>SMS</span>
          </div>

          <section className="bg-stars">
            <span className="star"></span>
            <span className="star"></span>
            <span className="star"></span>
            <span className="star"></span>
          </section>

          <div className="input-container">
            <input
              placeholder="Username"
              type="text"
              className="input-mail"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-container">
            <input
              placeholder="Password"
              type="password"
              className="input-pwd"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {isSignUp && (
            <div className="input-container">
              <input
                placeholder="Email"
                type="email"
                className="input-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          )}

          <button className="submit" type="submit">
            <span className="sign-text">{isSignUp ? 'Sign Up' : 'login'}</span>
          </button>

          <p className="signup-link">
            {isSignUp ? 'Already have an account?' : 'No account?'}
            <button
              className="up"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
                setSuccess('');
                setUsername('');
                setPassword('');
                setEmail('');
              }}
              style={{ background: 'none', border: 'none', color: '#fff', textDecoration: 'none', cursor: 'pointer' }}
            >
              {isSignUp ? 'Sign in!' : 'Sign up!'}
            </button>
          </p>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
