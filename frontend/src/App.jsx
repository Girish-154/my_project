import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Certification from './pages/Certification';
import QuizView from './pages/QuizView';
import './App.css';

function App() {
  return (
    <Router>
      <div className="layout">
        <nav className="navbar container">
          <Link to="/" className="nav-brand">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            myExamPrep
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <Link to="/login" className="btn-primary">Login</Link>
          </div>
        </nav>

        <main className="main-content container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/cert/:id" element={<Certification />} />
            <Route path="/quiz/:certId" element={<QuizView />} />
          </Routes>
        </main>

        <footer className="footer container">
          <p>&copy; {new Date().getFullYear()} myExamPrep. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
