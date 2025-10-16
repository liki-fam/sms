import React from 'react';
import { useNavigate } from 'react-router-dom';
import MatrixBackground from '../components/MatrixBackground';

const ProfilePage = ({ user, onLogout }) => {
  const navigate = useNavigate();

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#00ff41' }}>
      <MatrixBackground />
      <div style={{ position: 'relative', zIndex: 1, padding: '20px', maxWidth: '600px', margin: 'auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', textShadow: '0 0 10px #00ff41' }}>Profile</h2>
        <button
          onClick={() => navigate('/')}
          style={{
            marginBottom: '20px',
            padding: '15px',
            backgroundColor: 'rgba(108, 117, 125, 0.8)',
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
          Back to Home
        </button>

        <div style={{
          border: '2px solid #00ff41',
          padding: '30px',
          borderRadius: '8px',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)'
        }}>
          <h3 style={{ color: '#00ff41', marginBottom: '20px' }}>User Information</h3>
          <p style={{ color: '#ffffff', marginBottom: '10px' }}><strong>Username:</strong> {user.id}</p>
          <p style={{ color: '#ffffff', marginBottom: '10px' }}><strong>Email:</strong> {user.email || 'Not provided'}</p>
          <p style={{ color: '#ffffff', marginBottom: '20px' }}><strong>Role:</strong> {user.role || 'User'}</p>
        </div>

        <button
          onClick={onLogout}
          style={{
            marginTop: '20px',
            padding: '15px',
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
  );
};

export default ProfilePage;
