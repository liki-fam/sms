import React from 'react';
import { useNavigate } from 'react-router-dom';
import MatrixBackground from '../components/MatrixBackground';

const HomePage = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#00ff41' }}>
      <MatrixBackground />
      <div style={{ position: 'relative', zIndex: 1, padding: '20px', maxWidth: '800px', margin: 'auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', textShadow: '0 0 10px #00ff41' }}>Welcome, {user.id}!</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: '#ffffff' }}>This is your encrypted messaging dashboard.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px', maxWidth: '400px', margin: '0 auto' }}>
          <button
            onClick={() => navigate('/sent-messages')}
            style={{
              padding: '20px',
              fontSize: '16px',
              backgroundColor: 'rgba(0, 123, 255, 0.8)',
              color: 'white',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.8)'}
            onMouseOut={(e) => e.target.style.boxShadow = '0 0 10px rgba(0, 255, 65, 0.5)'}
          >
            Sent Messages
          </button>
          <button
            onClick={() => navigate('/received-messages')}
            style={{
              padding: '20px',
              fontSize: '16px',
              backgroundColor: 'rgba(40, 167, 69, 0.8)',
              color: 'white',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.8)'}
            onMouseOut={(e) => e.target.style.boxShadow = '0 0 10px rgba(0, 255, 65, 0.5)'}
          >
            Received Messages
          </button>
          <button
            onClick={() => navigate('/profile')}
            style={{
              padding: '20px',
              fontSize: '16px',
              backgroundColor: 'rgba(255, 193, 7, 0.8)',
              color: 'black',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.8)'}
            onMouseOut={(e) => e.target.style.boxShadow = '0 0 10px rgba(0, 255, 65, 0.5)'}
          >
            Profile
          </button>
          <button
            onClick={onLogout}
            style={{
              padding: '20px',
              fontSize: '16px',
              backgroundColor: 'rgba(220, 53, 69, 0.8)',
              color: 'white',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.8)'}
            onMouseOut={(e) => e.target.style.boxShadow = '0 0 10px rgba(0, 255, 65, 0.5)'}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
