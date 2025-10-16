import React, { useState } from 'react';
import { decryptMessage } from './encryption';

const MessageBubble = ({ msg, user, isSent, onDelete }) => {
  const [decryptedText, setDecryptedText] = useState('');
  const [isDecrypted, setIsDecrypted] = useState(false);
  const [decryptionKey, setDecryptionKey] = useState('');
  const [showKeyInput, setShowKeyInput] = useState(false);

  const handleDecrypt = () => {
    if (decryptionKey.trim()) {
      try {
        const decrypted = decryptMessage(msg.encrypted, decryptionKey);
        setDecryptedText(decrypted);
        setIsDecrypted(true);
        setShowKeyInput(false);
      } catch (error) {
        setDecryptedText('Failed to decrypt');
        setIsDecrypted(true);
      }
    }
  };

  const isOwnMessage = msg.sender === user.id;

  return (
    <div style={{
      marginBottom: '10px',
      textAlign: isOwnMessage ? 'right' : 'left'
    }}>
      <div style={{
        display: 'inline-block',
        padding: '10px',
        backgroundColor: isOwnMessage ? '#007bff' : '#f1f1f1',
        color: isOwnMessage ? 'white' : 'black',
        borderRadius: '10px',
        maxWidth: '60%'
      }}>
        <p><strong>{msg.sender}:</strong></p>
        {isSent ? (
          <p>{decryptMessage(msg.encrypted, msg.messageKey)}</p>
        ) : (
          isDecrypted ? (
            <p>{decryptedText}</p>
          ) : (
            <div>
              <p style={{ fontStyle: 'italic', color: '#666' }}>Encrypted: {msg.encrypted}</p>
              {!showKeyInput && (
                <button
                  onClick={() => setShowKeyInput(true)}
                  style={{
                    marginTop: '5px',
                    padding: '5px 10px',
                    fontSize: '12px',
                    backgroundColor: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Decrypt
                </button>
              )}
              {showKeyInput && (
                <div style={{ marginTop: '5px' }}>
                  <input
                    type="text"
                    value={decryptionKey}
                    onChange={(e) => setDecryptionKey(e.target.value)}
                    placeholder="Enter decryption key"
                    style={{
                      width: '100%',
                      padding: '5px',
                      fontSize: '12px',
                      marginBottom: '5px'
                    }}
                  />
                  <button
                    onClick={handleDecrypt}
                    style={{
                      padding: '5px 10px',
                      fontSize: '12px',
                      backgroundColor: '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      marginRight: '5px'
                    }}
                  >
                    Decrypt
                  </button>
                  <button
                    onClick={() => setShowKeyInput(false)}
                    style={{
                      padding: '5px 10px',
                      fontSize: '12px',
                      backgroundColor: '#6c757d',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )
        )}
        <p><small>{new Date(msg.timestamp).toLocaleString()}</small></p>
        {!isSent && (
          <button
            onClick={() => onDelete(msg.id)}
            style={{
              marginTop: '5px',
              padding: '5px 10px',
              fontSize: '12px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
