import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/certs');
        setCerts(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch certifications', error);
        setLoading(false);
      }
    };
    fetchCerts();
  }, []);

  // Group certs by category
  const categories = certs.reduce((acc, cert) => {
    if (!acc[cert.category]) acc[cert.category] = [];
    acc[cert.category].push(cert);
    return acc;
  }, {});

  return (
    <div className="home animate-fade-in">
      <header className="hero">
        <h1>Master Your Next <span className="highlight">Certification</span></h1>
        <p>Premium study materials, mock exams, and analytics for global IT certifications.</p>
      </header>

      {loading ? (
        <div className="loading">Loading Certifications...</div>
      ) : (
        <div className="cert-categories">
          {Object.keys(categories).map((category) => (
            <div key={category} className="category-section">
              <h2 className="category-title">{category} Certifications</h2>
              <div className="cert-grid">
                {categories[category].map((cert) => (
                  <div key={cert._id} className="cert-card glass-panel">
                    <div className="cert-provider">{cert.provider}</div>
                    <h3 className="cert-title">{cert.title}</h3>
                    <p className="cert-desc">{cert.description}</p>
                    <Link to={`/cert/${cert._id}`} className="btn-primary" style={{ display: 'inline-block', marginTop: '20px' }}>
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
