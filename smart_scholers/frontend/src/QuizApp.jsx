import React, { useState } from "react";
import questions from "./questions.json";
import Navbar2 from "./components/Navbar2";
import "./QuizApp.css"; // 👈 import CSS

export default function QuizApp() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);

  const handleAnswer = (option) => {
    setSelected(option);
    setTimeout(() => {
      if (option === questions[current].answer) {
        setScore(score + 1);
      }
      setSelected(null);
      setCurrent(current + 1);
    }, 1000);
  };

  if (current >= questions.length) {
    return (
      <div className="main12">
        <Navbar2 />
        <div className="quiz-container">
        <div className="result-container">
          <h2 className="result-title">🎉 Quiz Completed!</h2>
          <p>
            Your Score: <b>{score}/{questions.length}</b>
          </p>
          <button
            className="retry-btn"
            onClick={() => {
              setCurrent(0);
              setScore(0);
            }}
          >
            Retry Quiz
          </button>
        </div>
      </div>
      </div>
    );
  }

  return (
    <div className="main12">
      <Navbar2 />
      <div className="quiz-container">

      <div className="card">
        {/* Progress */}
        <div className="progress">
          <div className="flex-between">
            <span>Question {current + 1} of {questions.length}</span>
            
          </div>
                    <div className="flex-between">

          <span>Score: {score}</span>
            </div>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((current + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <h2 className="question-title">{questions[current].subject} Question</h2>
        <p className="question-text">{questions[current].question}</p>

        {/* Options */}
        <div className="options">
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className={`option-btn ${
                selected !== null
                  ? opt === questions[current].answer
                    ? "correct"
                    : selected === opt
                    ? "wrong"
                    : ""
                  : ""
              }`}
              disabled={selected !== null}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
    
    </div>
  );
}
