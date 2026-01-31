import React from 'react';
import '../styles/Navbar.css';

function Navbar() {
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Full page reload to ensure state updates properly
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">SocialPost</h1>
        <div className="nav-items">
          {user && (
            <>
              <span className="user-name">Welcome, {user.username}!</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
