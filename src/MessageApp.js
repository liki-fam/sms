import React, { useState, useEffect } from 'react';
import { encryptMessage, generateKey } from './encryption';
import usersData from './data/users.json';
import MessageBubble from './MessageBubble';

const MessageApp = ({ user, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [messageKey, setMessageKey] = useState('');
  const [key, setKey] = useState('');
  const [isKeySet, setIsKeySet] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState('');
  const [users, setUsers] = useState([]);
  const [currentTab, setCurrentTab] = useState('received');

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

  const handleDeleteMessage = (messageId) => {
    const updatedMessages = messages.filter(msg => msg.id !== messageId);
    setMessages(updatedMessages);
    localStorage.setItem('encryptedMessages', JSON.stringify(updatedMessages));
  };



  const filteredMessages = messages.filter(msg =>
    (msg.sender === user.id && msg.recipient === selectedRecipient) ||
    (msg.sender === selectedRecipient && msg.recipient === user.id)
  );

  if (!isKeySet) {
    return (
      <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
        <h2>Set Encryption Key</h2>
        <p>Welcome, {user.id}!</p>
        <input
          type="text"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter or generate a key"
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
        />
        <button onClick={handleGenerateKey} style={{ marginRight: '10px', padding: '10px' }}>
          Generate Key
        </button>
        <button onClick={handleSetKey} style={{ padding: '10px' }}>
          Set Key
        </button>
        <br />
        <button onClick={onLogout} style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f44336', color: 'white' }}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: '200px', borderRight: '1px solid #ccc', padding: '20px' }}>
        <h3>Users</h3>
        {users.filter(u => u.id !== user.id).map(u => (
          <div
            key={u.id}
            onClick={() => setSelectedRecipient(u.id)}
            style={{
              padding: '10px',
              cursor: 'pointer',
              backgroundColor: selectedRecipient === u.id ? '#e0e0e0' : 'transparent'
            }}
          >
            {u.id}
          </div>
        ))}
        <button onClick={onLogout} style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f44336', color: 'white' }}>
          Logout
        </button>
      </div>
      <div style={{ flex: 1, padding: '20px' }}>
        <h2>Chat with {selectedRecipient || 'Select a user'}</h2>
        {selectedRecipient && (
          <>
            <div style={{ marginBottom: '20px' }}>
              <button
                onClick={() => setCurrentTab('sent')}
                style={{
                  padding: '10px',
                  marginRight: '10px',
                  backgroundColor: currentTab === 'sent' ? '#007bff' : '#f1f1f1',
                  color: currentTab === 'sent' ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Sent Messages
              </button>
              <button
                onClick={() => setCurrentTab('received')}
                style={{
                  padding: '10px',
                  backgroundColor: currentTab === 'received' ? '#007bff' : '#f1f1f1',
                  color: currentTab === 'received' ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}
              >
                Received Messages
              </button>
            </div>
            {currentTab === 'sent' && (
              <>
                <div style={{ marginBottom: '20px' }}>
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message"
                    style={{ width: '50%', padding: '10px', marginRight: '10px' }}
                  />
                  <input
                    type="text"
                    value={messageKey}
                    onChange={(e) => setMessageKey(e.target.value)}
                    placeholder="Message key"
                    style={{ width: '20%', padding: '10px', marginRight: '10px' }}
                  />
                  <button onClick={handleSendMessage} style={{ padding: '10px' }}>
                    Send
                  </button>
                </div>
                <div style={{ height: '400px', overflowY: 'scroll', border: '1px solid #ccc', padding: '10px' }}>
                  {filteredMessages.filter(msg => msg.sender === user.id).map((msg) => (
                    <MessageBubble key={msg.id} msg={msg} user={user} isSent={true} />
                  ))}
                </div>
              </>
            )}
            {currentTab === 'received' && (
              <div style={{ height: '400px', overflowY: 'scroll', border: '1px solid #ccc', padding: '10px' }}>
                {filteredMessages.filter(msg => msg.recipient === user.id).map((msg) => (
                  <MessageBubble key={msg.id} msg={msg} user={user} isSent={false} onDelete={handleDeleteMessage} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default MessageApp;
