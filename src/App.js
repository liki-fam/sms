import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import SentMessagesPage from './pages/SentMessagesPage';
import ReceivedMessagesPage from './pages/ReceivedMessagesPage';
import ProfilePage from './pages/ProfilePage';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <LoginPage onLogin={handleLogin} />} />
          <Route path="/" element={user ? <HomePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
          <Route path="/sent-messages" element={user ? <SentMessagesPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
          <Route path="/received-messages" element={user ? <ReceivedMessagesPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <ProfilePage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
