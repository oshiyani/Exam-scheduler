import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './components/LandingPage';
import RegisterForm from './components/RegisterForm';
import LoginPage from './components/LoginPage';
import Dashboard from './components/HomePage';
import AddExam from './components/AddExam';
import ListExams from './components/ListExams';
import Contact from './components/Contact';
import About from './components/About';
import './App.css';

// Protected route component
const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/add-exam" element={
              <ProtectedRoute>
                <AddExam />
              </ProtectedRoute>
            } />
            <Route path="/list-exams" element={
              <ProtectedRoute>
                <ListExams />
              </ProtectedRoute>
            } />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;