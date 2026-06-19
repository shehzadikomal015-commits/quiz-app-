import React, { useState } from "react";
import "./index.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Markup Language",
      "Hyperlinks Text Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["CSS", "Java", "Python", "C++"],
    answer: "CSS",
  },
  {
    question: "Which company developed React?",
    options: ["Google", "Meta", "Microsoft", "Apple"],
    answer: "Meta",
  },
  {
    question: "Which hook is used for state management?",
    options: ["useState", "useEffect", "useRef", "useMemo"],
    answer: "useState",
  },
  {
    question: "Which symbol is used for JSX expressions?",
    options: ["{}", "[]", "()", "<>"],
    answer: "{}",
  },
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    const updatedAnswers = [...selectedAnswers];
    updatedAnswers[currentQuestion] = option;
    setSelectedAnswers(updatedAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let score = 0;

    questions.forEach((question, index) => {
      if (selectedAnswers[index] === question.answer) {
        score++;
      }
    });

    return score;
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResult(false);
  };

  const progress =
    ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="container">
      {showResult ? (
        <div className="result-card">
          <h1>🎉 Quiz Completed</h1>

          <div className="score-circle">
            {calculateScore()}/{questions.length}
          </div>

          <p>Your Final Score</p>

          <button className="restart-btn" onClick={restartQuiz}>
            Restart Quiz
          </button>
        </div>
      ) : (
        <div className="quiz-card">
          <div className="top-bar">
            <h1>Quiz App</h1>
            <span>
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>

          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <h2 className="question">
            {questions[currentQuestion].question}
          </h2>

          <div className="options">
            {questions[currentQuestion].options.map(
              (option, index) => (
                <button
                  key={index}
                  className={`option-btn ${
                    selectedAnswers[currentQuestion] === option
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => handleAnswer(option)}
                >
                  {option}
                </button>
              )
            )}
          </div>

          <div className="navigation">
            <button
              className="prev-btn"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </button>

            <button className="next-btn" onClick={nextQuestion}>
              {currentQuestion === questions.length - 1
                ? "Finish"
                : "Next"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Quiz;