import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <h1>Welcome to Restaurant Billing System</h1>
      <div className="landing-buttons">
        <button onClick={() => navigate('/staff')}>👨‍🍳 Staff</button>
        <button onClick={() => navigate('/admin-login')}>🛠 Admin</button>
      </div>
    </div>
  );
};

export default LandingPage;
