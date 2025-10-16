import React, { useState, useEffect } from 'react';
import MessageBubble from '../MessageBubble';
import { useNavigate } from 'react-router-dom';
import MatrixBackground from '../components/MatrixBackground';

const ReceivedMessagesPage = ({ user, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load messages from localStorage
    const storedMessages = localStorage.getItem('encryptedMessages');
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }
  }, []);

  const handleDeleteMessage = (messageId) => {
    const updatedMessages = messages.filter(msg => msg.id !== messageId);
    setMessages(updatedMessages);
    localStorage.setItem('encryptedMessages', JSON.stringify(updatedMessages));
  };

  const receivedMessages = messages.filter(msg => msg.recipient === user.id);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#00ff41' }}>
      <MatrixBackground />
      <div style={{ position: 'relative', zIndex: 1, padding: '20px', maxWidth: '800px', margin: 'auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', textShadow: '0 0 10px #00ff41', textAlign: 'center' }}>Received Messages</h2>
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
          height: '400px',
          overflowY: 'scroll',
          border: '2px solid #00ff41',
          padding: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          borderRadius: '8px',
          boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)'
        }}>
          {receivedMessages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} user={user} isSent={false} onDelete={handleDeleteMessage} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReceivedMessagesPage;
