import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './Certification.css';

const Certification = () => {
  const { id } = useParams();
  const [cert, setCert] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCert = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/certs/${id}`);
        setCert(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch certification', error);
        setLoading(false);
      }
    };
    fetchCert();
  }, [id]);

  if (loading) return <div className="loading mt-5">Loading Certification Details...</div>;
  if (!cert) return <div className="loading mt-5">Certification Not Found</div>;

  return (
    <div className="certification-page animate-fade-in">
      <div className="cert-header glass-panel">
        <span className="cert-provider-badge">{cert.provider}</span>
        <h1>{cert.title}</h1>
        <p>{cert.description}</p>
        <div className="actions">
          <Link to={`/quiz/${cert._id}`} className="btn-primary" style={{ fontSize: '1.1rem', padding: '12px 30px' }}>
            Start Mock Exam
          </Link>
        </div>
      </div>

      <div className="cert-content">
        <div className="syllabus-section glass-panel">
          <h2>Syllabus & Topics</h2>
          <ul className="syllabus-list">
            {cert.syllabus?.map((item, idx) => (
              <li key={idx} className="syllabus-item">
                <h4>{item.topic}</h4>
                <p>{item.details}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="materials-section glass-panel">
          <h2>Study Materials</h2>
          <div className="materials-grid">
            {cert.materials?.map((mat, idx) => (
              <a key={idx} href={mat.link} target="_blank" rel="noreferrer" className="material-card">
                <div className={`material-icon ${mat.type}`}></div>
                <div className="material-info">
                  <h4>{mat.title}</h4>
                  <span>{mat.type.toUpperCase()}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certification;
