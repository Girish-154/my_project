import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [results, setResults] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem('userInfo');
    if (!user) {
      navigate('/login');
    } else {
      setUserInfo(JSON.parse(user));
    }
  }, [navigate]);

  useEffect(() => {
    const fetchResults = async () => {
      if (userInfo) {
        try {
          const res = await axios.get(`http://localhost:5000/api/quizzes/results/${userInfo._id}`);
          setResults(res.data);
        } catch (error) {
          console.error('Failed to fetch results', error);
        }
      }
    };
    fetchResults();
  }, [userInfo]);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  if (!userInfo) return null;

  return (
    <div className="dashboard animate-fade-in">
      <header className="dashboard-header glass-panel">
        <div className="user-info">
          <h1>Welcome, {userInfo.name}</h1>
          <p>{userInfo.email}</p>
        </div>
        <button className="btn-secondary" onClick={handleLogout}>Logout</button>
      </header>

      <div className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card glass-panel">
            <h3>Exams Taken</h3>
            <div className="stat-value">{results.length}</div>
          </div>
          <div className="stat-card glass-panel">
            <h3>Average Score</h3>
            <div className="stat-value">
              {results.length > 0
                ? Math.round((results.reduce((acc, curr) => acc + (curr.score/curr.totalQuestions), 0) / results.length) * 100) + '%'
                : 'N/A'}
            </div>
          </div>
        </div>

        <div className="recent-activity glass-panel">
          <h2>Recent Activity</h2>
          {results.length === 0 ? (
            <p className="no-data">You haven't taken any mock exams yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="activity-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Certification</th>
                    <th>Score</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res, idx) => (
                    <tr key={idx}>
                      <td>{new Date(res.date).toLocaleDateString()}</td>
                      <td>{res.certification?.title}</td>
                      <td>{res.score} / {res.totalQuestions}</td>
                      <td>
                        <span className={`badge ${((res.score/res.totalQuestions)*100) >= 70 ? 'pass' : 'fail'}`}>
                          {((res.score/res.totalQuestions)*100).toFixed(0)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
