import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="logo">Exam Scheduler</div>
      <nav className="nav">
        <button 
          className="login-button" 
          onClick={handleLogin}
          type="button"
        >
          Login
        </button>
      </nav>
    </header>
  );
};

export default Header;
