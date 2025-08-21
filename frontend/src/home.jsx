import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home() {
  const navigate = useNavigate();

  const logout = () => {
    navigate('/');
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="heading">Welcome to Your Dashboard</h1>
        <p className="sub-text">
          Manage your account, explore features, and stay connected.
        </p>
      </header>

      <div className="card-container">
        <div className="card">
          <h2>📊 Analytics</h2>
          <p>View real-time data and track your performance.</p>
        </div>
        <div className="card">
          <h2>🛠 Settings</h2>
          <p>Update your profile and adjust your preferences.</p>
        </div>
        <div className="card">
          <h2>💬 Messages</h2>
          <p>Check and respond to notifications and alerts.</p>
        </div>
      </div>

      <button className="logout-btn" onClick={logout}>
        🚪 Logout
      </button>
    </div>
  );
}

export default Home;
