import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-container">
            <h2>About Exam Management System</h2>
            
            <section className="about-section">
                <h3>Introduction</h3>
                <p>The Exam Management System is a comprehensive solution designed to streamline the process of managing academic examinations. Our system provides a user-friendly interface for administrators to efficiently handle all aspects of exam scheduling and management.</p>
            </section>

            <section className="about-section">
                <h3>Key Features</h3>
                <ul className="features-list">
                    <li>Easy exam scheduling and management</li>
                    <li>Department-wise exam organization</li>
                    <li>Semester-based exam tracking</li>
                    <li>Time and date management</li>
                    <li>Location and duration settings</li>
                    <li>Exam instructions management</li>
                    <li>Secure user authentication</li>
                </ul>
            </section>

            <section className="about-section">
                <h3>Benefits</h3>
                <ul className="benefits-list">
                    <li>Reduces administrative workload</li>
                    <li>Improves exam organization</li>
                    <li>Enhances communication</li>
                    <li>Provides real-time updates</li>
                    <li>Easy to use interface</li>
                    <li>Secure and reliable</li>
                </ul>
            </section>

            <section className="about-section">
                <h3>Our Mission</h3>
                <p>Our mission is to provide educational institutions with a powerful, yet easy-to-use tool for managing their examination processes. We strive to make the exam management process more efficient, organized, and stress-free for both administrators and students.</p>
            </section>
        </div>
    );
};

export default About;
