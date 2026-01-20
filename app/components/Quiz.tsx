import React, { useState } from 'react';

interface QuizProps {
  lesson: string;
  onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ lesson, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const quizData: Record<string, any> = {
    'HTML Introduction and Structure': {
      questions: [
        {
          question: "What does HTML stand for?",
          options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark Language"],
          correct: 0
        },
        {
          question: "Which tag is used for the largest heading?",
          options: ["<h6>", "<h1>", "<heading>"],
          correct: 1
        }
      ]
    },
    'CSS Introduction and Syntax': {
      questions: [
        {
          question: "What does CSS stand for?",
          options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets"],
          correct: 0
        },
        {
          question: "How do you select an element with id 'header'?",
          options: [".header", "#header", "header"],
          correct: 1
        }
      ]
    }
  };

  const quiz = quizData[lesson];
  if (!quiz) return null;

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers, answerIndex];
    setAnswers(newAnswers);

    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const score = newAnswers.reduce((acc, answer, index) => 
        answer === quiz.questions[index].correct ? acc + 1 : acc, 0
      );
      setShowResults(true);
      onComplete(score);
    }
  };

  if (showResults) {
    const score = answers.reduce((acc, answer, index) => 
      answer === quiz.questions[index].correct ? acc + 1 : acc, 0
    );
    const percentage = (score / quiz.questions.length) * 100;

    return (
      <div className="quiz-results">
        <h3>🎉 Quiz Complete!</h3>
        <div className="score">
          <span className="score-number">{score}/{quiz.questions.length}</span>
          <span className="score-percentage">({percentage}%)</span>
        </div>
        <p>{percentage >= 70 ? "Great job! You can move to the next lesson." : "Try reviewing the lesson and take the quiz again."}</p>
        
        <style jsx>{`
          .quiz-results {
            text-align: center;
            padding: 30px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .score-number {
            font-size: 2em;
            font-weight: bold;
            color: #4caf50;
          }
          .score-percentage {
            font-size: 1.2em;
            color: #666;
            margin-left: 10px;
          }
        `}</style>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h3>📝 Quick Quiz</h3>
        <span className="question-counter">{currentQuestion + 1} of {quiz.questions.length}</span>
      </div>
      
      <div className="question">
        <h4>{question.question}</h4>
        <div className="options">
          {question.options.map((option: string, index: number) => (
            <button
              key={index}
              className="option-btn"
              onClick={() => handleAnswer(index)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        .quiz-container {
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          margin: 20px 0;
        }

        .quiz-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #eee;
        }

        .question-counter {
          background: #667eea;
          color: white;
          padding: 5px 10px;
          border-radius: 15px;
          font-size: 12px;
        }

        .question h4 {
          margin-bottom: 15px;
          color: #333;
        }

        .options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .option-btn {
          padding: 15px;
          border: 2px solid #ddd;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
        }

        .option-btn:hover {
          border-color: #667eea;
          background: #f0f4ff;
        }
      `}</style>
    </div>
  );
};

export default Quiz;