import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './SideNav.css';

const SideNav = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <nav className="sidenav">
            <div className="sidenav-header">
                <h2>Exam Management</h2>
            </div>
            <ul className="sidenav-links">
                <li>
                    <Link to="/dashboard" className="sidenav-link">
                        <i className="fas fa-home"></i>
                        <span>Home</span>
                    </Link>
                </li>
                <li>
                    <Link to="/add-exam" className="sidenav-link">
                        <i className="fas fa-plus-circle"></i>
                        <span>Add Exam</span>
                    </Link>
                </li>
                <li>
                    <Link to="/list-exams" className="sidenav-link">
                        <i className="fas fa-list"></i>
                        <span>List Exams</span>
                    </Link>
                </li>
                <li>
                    <Link to="/contact" className="sidenav-link">
                        <i className="fas fa-envelope"></i>
                        <span>Contact</span>
                    </Link>
                </li>
                <li>
                    <Link to="/about" className="sidenav-link">
                        <i className="fas fa-info-circle"></i>
                        <span>About</span>
                    </Link>
                </li>
                <li>
                    <button 
                        onClick={handleLogout} 
                        className="sidenav-link logout-link"
                    >
                        <i className="fas fa-sign-out-alt"></i>
                        <span>Logout</span>
                    </button>
                </li>
            </ul>
        </nav>
    );
};

export default SideNav;
