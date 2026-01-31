import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import Feed from './components/Feed';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if token exists in localStorage
    const savedToken = localStorage.getItem('token');
    setToken(savedToken);
    setIsLoading(false);
  }, []);

  // Listen for storage changes (logout from other tabs)
  useEffect(() => {
    const handleStorageChange = () => {
      const savedToken = localStorage.getItem('token');
      setToken(savedToken);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (isLoading) return <div className="App loading">Loading...</div>;

  return (
    <Router>
      <div className="App">
        {token && <Navbar />}
        <Routes>
          <Route path="/login" element={token ? <Navigate to="/feed" /> : <Login />} />
          <Route path="/signup" element={token ? <Navigate to="/feed" /> : <Signup />} />
          <Route
            path="/feed"
            element={token ? <Feed /> : <Navigate to="/login" />}
          />
          <Route
            path="/"
            element={token ? <Navigate to="/feed" /> : <Navigate to="/login" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
