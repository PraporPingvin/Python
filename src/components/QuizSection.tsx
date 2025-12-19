// components/QuizSection.tsx
import React, { useState } from 'react';
import type { QuizQuestion } from '../types';
import { ZapIcon, HeartIcon, TrophyIcon } from './icon';

interface QuizSectionProps {
  questions: QuizQuestion[];
  onQuizComplete: (score: number, livesLeft: number) => void;
}

const QuizSection: React.FC<QuizSectionProps> = ({ questions, onQuizComplete }) => {
  const [gameState, setGameState] = useState({
    lives: 3,
    score: 0,
    currentQuestionIndex: 0,
    isQuizActive: true,
    showResult: false,
    selectedAnswer: null as number | null,
  });

  const currentQuestion = questions[gameState.currentQuestionIndex];

  const handleAnswerSelect = (answerIndex: number) => {
    if (!gameState.isQuizActive || gameState.selectedAnswer !== null) return;

    setGameState(prev => ({
      ...prev,
      selectedAnswer: answerIndex,
    }));

    setTimeout(() => {
      const isCorrect = answerIndex === currentQuestion.correctAnswer;
      
      if (isCorrect) {
        setGameState(prev => ({
          ...prev,
          score: prev.score + 10,
          showResult: true,
        }));
      } else {
        setGameState(prev => ({
          ...prev,
          lives: prev.lives - 1,
          showResult: true,
        }));
      }

      setTimeout(() => {
        if (gameState.currentQuestionIndex === questions.length - 1 || gameState.lives === 1) {
          // Конец викторины
          setGameState(prev => ({
            ...prev,
            isQuizActive: false,
          }));
          onQuizComplete(gameState.score + (isCorrect ? 10 : 0), gameState.lives - (isCorrect ? 0 : 1));
        } else {
          // Переход к следующему вопросу
          setGameState(prev => ({
            ...prev,
            currentQuestionIndex: prev.currentQuestionIndex + 1,
            selectedAnswer: null,
            showResult: false,
          }));
        }
      }, 2000);
    }, 500);
  };

  const restartQuiz = () => {
    setGameState({
      lives: 3,
      score: 0,
      currentQuestionIndex: 0,
      isQuizActive: true,
      showResult: false,
      selectedAnswer: null,
    });
  };

  if (!gameState.isQuizActive) {
    return (
      <div className="quiz-section quiz-completed">
        <h2>
          <span className="section-icon">
            <TrophyIcon />
          </span>
          Викторина завершена!
        </h2>
        <div className="quiz-result">
          <div className="result-stats">
            <div className="result-stat">
              <h3>{gameState.score}</h3>
              <p>Очков заработано</p>
            </div>
            <div className="result-stat">
              <h3>{gameState.lives}</h3>
              <p>Жизней осталось</p>
            </div>
            <div className="result-stat">
              <h3>
                {questions.filter((_, index) => index < gameState.currentQuestionIndex).length + 
                 (gameState.currentQuestionIndex < questions.length ? 1 : 0)}/{questions.length}
              </h3>
              <p>Вопросов пройдено</p>
            </div>
          </div>
          <button onClick={restartQuiz} className="restart-btn">
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-section">
      <div className="quiz-header">
        <h2>
          <span className="section-icon">
            <ZapIcon />
          </span>
          Проверь свои знания
        </h2>
        <div className="quiz-stats">
          <div className="lives-counter">
            {Array.from({ length: 3 }).map((_, index) => (
              <HeartIcon key={index} isActive={index < gameState.lives} />
            ))}
            <span>{gameState.lives}/3 жизней</span>
          </div>
          <div className="score-counter">
            <span className="score-label">Очки:</span>
            <span className="score-value">{gameState.score}</span>
          </div>
        </div>
      </div>

      <div className="quiz-progress">
        <div className="progress-text">
          Вопрос {gameState.currentQuestionIndex + 1} из {questions.length}
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${((gameState.currentQuestionIndex + 1) / questions.length) * 100}%` 
            }} 
          />
        </div>
      </div>

      <div className="quiz-question">
        <h3>{currentQuestion.question}</h3>
        <div className="quiz-options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              className={`quiz-option ${
                gameState.selectedAnswer === index
                  ? index === currentQuestion.correctAnswer
                    ? 'correct'
                    : 'incorrect'
                  : ''
              } ${gameState.selectedAnswer !== null ? 'disabled' : ''}`}
              onClick={() => handleAnswerSelect(index)}
              disabled={gameState.selectedAnswer !== null}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}.
              </span>
              <span className="option-text">{option}</span>
              {gameState.selectedAnswer === index && index === currentQuestion.correctAnswer && (
                <span className="feedback-icon">✓</span>
              )}
              {gameState.selectedAnswer === index && index !== currentQuestion.correctAnswer && (
                <span className="feedback-icon">✗</span>
              )}
            </button>
          ))}
        </div>

        {gameState.showResult && (
          <div className="quiz-explanation">
            <div className={`explanation-header ${
              gameState.selectedAnswer === currentQuestion.correctAnswer ? 'correct' : 'incorrect'
            }`}>
              {gameState.selectedAnswer === currentQuestion.correctAnswer 
                ? 'Правильно! +10 очков' 
                : `Неправильно! -1 жизнь`}
            </div>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizSection;