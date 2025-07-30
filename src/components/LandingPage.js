import React from 'react';
import './LandingPage.css';
import Header from './Header';

const LandingPage = () => {
  return (
    <div className="landing-container">
      <Header />

      <main className="hero-section">
        <h2 className="hero-title">Smart Exam Scheduling</h2>
        <p className="hero-subtitle">Organize and manage exams effortlessly</p>
        <button className="cta-button">Schedule Your Exam</button>
      </main>

      <section className="stats-section">
        <div className="stat-box">
          <div className="stat-icon">🧑‍🎓</div>
          <h3>10,000+ Students</h3>
        </div>
        <div className="stat-box">
          <div className="stat-icon">📅</div>
          <h3>5,000+ Exams Scheduled</h3>
        </div>
        <div className="stat-box">
          <div className="stat-icon">⏰</div>
          <h3>99.9% On-Time Alerts</h3>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
