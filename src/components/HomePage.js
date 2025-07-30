import React from 'react';
import { useNavigate } from 'react-router-dom';
import SideNav from './SideNav';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  // Function to handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="home-container">
      <SideNav />
      
      <main className="main-content">
        <div className="home-header">
          {/* <h1>Exam Scheduler</h1> */}
          {/* <button className="logout-button" onClick={handleLogout}>
            Logout
          </button> */}
        </div>

        <div className="home-content">
          <div className="welcome-section">
            <h2>Welcome to Exam Scheduler</h2>
            <p>Manage and schedule your exams efficiently</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <h3>Schedule Exams</h3>
              <p>Plan and organize your exams with ease</p>
            </div>
            <div className="feature-card">
              <h3>View Schedule</h3>
              <p>Check your upcoming exams and deadlines</p>
            </div>
            <div className="feature-card">
              <h3>Manage Students</h3>
              <p>Track student progress and attendance</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
