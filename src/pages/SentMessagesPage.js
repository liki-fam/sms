import React, { useState, useEffect } from 'react';
import { encryptMessage, generateKey } from '../encryption';
import usersData from '../data/users.json';
import MessageBubble from '../MessageBubble';
import { useNavigate } from 'react-router-dom';
import MatrixBackground from '../components/MatrixBackground';

const SentMessagesPage = ({ user, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [messageKey, setMessageKey] = useState('');
  const [key, setKey] = useState('');
  const [isKeySet, setIsKeySet] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setUsers(usersData);
    // Load messages from localStorage
    const storedMessages = localStorage.getItem('encryptedMessages');
    if (storedMessages) {
      setMessages(JSON.parse(storedMessages));
    }
  }, []);

  const handleSetKey = () => {
    if (key.trim()) {
      setIsKeySet(true);
    }
  };

  const handleGenerateKey = () => {
    const newKey = generateKey();
    setKey(newKey);
  };

  const handleSendMessage = () => {
    if (newMessage.trim() && isKeySet && selectedRecipient && messageKey.trim()) {
      const encrypted = encryptMessage(newMessage, messageKey);
      const messageObj = { id: Date.now(), encrypted, timestamp: new Date().toISOString(), sender: user.id, recipient: selectedRecipient, messageKey };
      const updatedMessages = [...messages, messageObj];
      setMessages(updatedMessages);
      localStorage.setItem('encryptedMessages', JSON.stringify(updatedMessages));
      setNewMessage('');
      setMessageKey('');
    }
  };

  const sentMessages = messages.filter(msg => msg.sender === user.id);

  if (!isKeySet) {
    return (
      <div style={{ position: 'relative', minHeight: '100vh', color: '#00ff41' }}>
        <MatrixBackground />
        <div style={{ position: 'relative', zIndex: 1, padding: '20px', maxWidth: '400px', margin: 'auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', textShadow: '0 0 10px #00ff41' }}>Set Encryption Key</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '20px', color: '#ffffff' }}>Welcome, {user.id}!</p>
          <input
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="Enter or generate a key"
            style={{
              width: '100%',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              color: '#00ff41',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              fontSize: '16px',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)'
            }}
          />
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button
              onClick={handleGenerateKey}
              style={{
                flex: 1,
                padding: '15px',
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
              Generate Key
            </button>
            <button
              onClick={handleSetKey}
              style={{
                flex: 1,
                padding: '15px',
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
              Set Key
            </button>
          </div>
          <button
            onClick={() => navigate('/')}
            style={{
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
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh', color: '#00ff41' }}>
      <MatrixBackground />
      <div style={{ position: 'relative', zIndex: 1, padding: '20px', maxWidth: '800px', margin: 'auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', textShadow: '0 0 10px #00ff41', textAlign: 'center' }}>Sent Messages</h2>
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

        <div style={{ marginBottom: '20px', backgroundColor: 'rgba(0, 0, 0, 0.8)', padding: '20px', borderRadius: '8px', border: '2px solid #00ff41', boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)' }}>
          <h3 style={{ color: '#00ff41', marginBottom: '15px' }}>Send New Message</h3>
          <select
            value={selectedRecipient}
            onChange={(e) => setSelectedRecipient(e.target.value)}
            style={{
              width: '100%',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              color: '#00ff41',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              fontSize: '16px',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)'
            }}
          >
            <option value="" style={{ backgroundColor: '#000', color: '#00ff41' }}>Select recipient</option>
            {users.filter(u => u.id !== user.id).map(u => (
              <option key={u.id} value={u.id} style={{ backgroundColor: '#000', color: '#00ff41' }}>{u.id}</option>
            ))}
          </select>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message"
            style={{
              width: '100%',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              color: '#00ff41',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              fontSize: '16px',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)'
            }}
          />
          <input
            type="text"
            value={messageKey}
            onChange={(e) => setMessageKey(e.target.value)}
            placeholder="Message key"
            style={{
              width: '100%',
              padding: '15px',
              marginBottom: '15px',
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              color: '#00ff41',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              fontSize: '16px',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)'
            }}
          />
          <button
            onClick={handleSendMessage}
            style={{
              width: '100%',
              padding: '15px',
              backgroundColor: 'rgba(0, 123, 255, 0.8)',
              color: 'white',
              border: '2px solid #00ff41',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => e.target.style.boxShadow = '0 0 20px rgba(0, 255, 65, 0.8)'}
            onMouseOut={(e) => e.target.style.boxShadow = '0 0 10px rgba(0, 255, 65, 0.5)'}
          >
            Send Message
          </button>
        </div>

        <div style={{
          height: '400px',
          overflowY: 'scroll',
          border: '2px solid #00ff41',
          padding: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          borderRadius: '8px',
          boxShadow: '0 0 10px rgba(0, 255, 65, 0.5)'
        }}>
          {sentMessages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} user={user} isSent={true} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SentMessagesPage;
