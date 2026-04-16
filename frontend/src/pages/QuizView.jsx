import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './QuizView.css';

const QuizView = () => {
  const { certId } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/quizzes/${certId}`);
        setQuestions(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch questions', error);
        setLoading(false);
      }
    };
    fetchQuestions();
  }, [certId]);

  const handleSelect = (idx) => {
    if (showExplanation) return; // Prevent changing after answer
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setShowExplanation(true);
    if (selectedOption === questions[currentIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      setQuizFinished(true);
      // In a real app we'd submit score here to backend.
    }
  };

  if (loading) return <div className="loading mt-5">Loading Mock Exam...</div>;
  if (!questions || questions.length === 0) return <div className="loading mt-5">No questions available for this exam.</div>;

  const currentQ = questions[currentIndex];

  if (quizFinished) {
    return (
      <div className="quiz-result glass-panel animate-fade-in">
        <h2>Exam Completed!</h2>
        <div className="score-display">
          <span className="score">{score}</span> / {questions.length}
        </div>
        <p>Your mock exam percentage: {((score / questions.length) * 100).toFixed(0)}%</p>
        <div className="mt-4">
          <button className="btn-primary" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-container animate-fade-in">
      <div className="quiz-header">
        <span>Question {currentIndex + 1} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>

      <div className="quiz-card glass-panel">
        <h2 className="question-text">{currentQ.text}</h2>

        <div className="options-grid">
          {currentQ.options.map((opt, idx) => {
            let className = 'option-btn';
            if (selectedOption === idx) className += ' selected';
            if (showExplanation) {
              if (idx === currentQ.correctAnswer) className += ' correct';
              else if (selectedOption === idx) className += ' incorrect';
            }

            return (
              <button key={idx} className={className} onClick={() => handleSelect(idx)}>
                <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                {opt}
              </button>
            );
          })}
        </div>

        {!showExplanation ? (
          <button className="btn-primary mt-4 submit-btn" onClick={handleSubmitAnswer} disabled={selectedOption === null}>
            Submit Answer
          </button>
        ) : (
          <div className="explanation-box animate-fade-in">
            <div className={`status ${selectedOption === currentQ.correctAnswer ? 'pass' : 'fail'}`}>
               {selectedOption === currentQ.correctAnswer ? 'Correct!' : 'Incorrect'}
            </div>
            <p><strong>Explanation:</strong> {currentQ.explanation}</p>
            <button className="btn-primary" onClick={handleNextQuestion}>
              {currentIndex + 1 < questions.length ? 'Next Question' : 'Finish Exam'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizView;
