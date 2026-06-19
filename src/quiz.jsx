import React, { useState } from "react";
import "./index.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Markup Language",
      "Hyperlinks Text Mark Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: "CSS",
  },
  {
    question: "Which JavaScript library is used for UI development?",
    options: ["Laravel", "React", "Django", "PHP"],
    answer: "React",
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  return (
    <div className="container">
      {showScore ? (
        <div className="score-card">
          <h1>Quiz Finished 🎉</h1>
          <h2>
            Your Score: {score} / {questions.length}
          </h2>
        </div>
      ) : (
        <div className="quiz-card">
          <h1>Quiz App</h1>

          <div className="question-section">
            <p>
              Question {currentQuestion + 1} of {questions.length}
            </p>

            <h2>{questions[currentQuestion].question}</h2>
          </div>

          <div className="answer-section">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className="option-btn"
                onClick={() => handleAnswer(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;