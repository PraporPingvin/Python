// App.tsx
import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import LessonsSection from './components/LessonsSection';
import CodeExamplesSection from './components/CodeExamplesSection';
import QuizSection from './components/QuizSection';
import type { Lesson, CodeExample, QuizQuestion } from './types';
import { initialLessons } from './components/LessonData';
import { AlertTriangleIcon, ZapIcon, TerminalIcon, UsersIcon, AwardIcon, TrophyIcon } from './components/icon';

const App: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
  const [activeLessonId, setActiveLessonId] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [gameStats, setGameStats] = useState({
    totalScore: 0,
    gamesPlayed: 0,
    bestScore: 0,
  });

  // Примеры кода
  const codeExamples: CodeExample[] = [
    {
      id: 1,
      title: 'Первая программа на Python',
      code: '# Это комментарий\nprint("Привет, мир!")\n\n# Объявление переменной\nname = "Алексей"\nprint(f"Меня зовут {name}")',
      explanation: 'Функция print() выводит текст на экран. Переменные хранят данные для использования в программе.',
    },
    {
      id: 2,
      title: 'Работа со списками',
      code: '# Создание списка\nfruits = ["яблоко", "банан", "апельсин"]\n\n# Добавление элемента\nfruits.append("киви")\n\n# Перебор элементов\nfor fruit in fruits:\n    print(fruit)\n\n# Сумма чисел\nnumbers = [1, 2, 3, 4, 5]\ntotal = sum(numbers)\nprint(f"Сумма: {total}")',
      explanation: 'Списки в Python позволяют хранить коллекции элементов. Они изменяемы и поддерживают различные операции.',
    },
    {
      id: 3,
      title: 'Условные конструкции',
      code: 'number = 10\n\nif number > 0:\n    print("Число положительное")\nelif number < 0:\n    print("Число отрицательное")\nelse:\n    print("Число равно нулю")\n\n# Проверка наличия элемента в списке\nitems = [1, 2, 3, 4, 5]\nif 5 in items:\n    print("Число 5 находится в списке")',
      explanation: 'Условные операторы позволяют выполнять разные блоки кода в зависимости от условий.',
    },
    {
      id: 4,
      title: 'Функции и lambda',
      code: 'def multiply(a, b):\n    return a * b\n\nresult = multiply(5, 3)\nprint(f"Результат: {result}")\n\n# Лямбда-функция\nsquare = lambda x: x ** 2\nprint(f"Квадрат 4: {square(4)}")\n\n# Использование с map\nnumbers = [1, 2, 3, 4, 5]\nsquared = list(map(lambda x: x ** 2, numbers))\nprint(f"Квадраты: {squared}")',
      explanation: 'Функции позволяют повторно использовать код. Lambda функции - это анонимные функции в одну строку.',
    },
    {
      id: 5,
      title: 'Работа с файлами',
      code: '# Запись в файл\nwith open("data.txt", "w") as file:\n    file.write("Привет, файл!\\n")\n    file.write("Это пример записи.\\n")\n\n# Чтение из файла\nwith open("data.txt", "r") as file:\n    content = file.read()\n    print("Содержимое файла:")\n    print(content)',
      explanation: 'Контекстный менеджер with автоматически закрывает файл после использования.',
    },
  ];

  const toggleLesson = (id: number) => {
    setActiveLessonId(activeLessonId === id ? -1 : id);
  };

  const toggleComplete = (id: number) => {
    setLessons(lessons.map(lesson => 
      lesson.id === id ? { ...lesson, completed: !lesson.completed } : lesson
    ));
  };

  // Подготовка вопросов для викторины
  const prepareQuizQuestions = () => {
    const allQuestions: QuizQuestion[] = [];
    lessons.forEach(lesson => {
      if (lesson.questions) {
        allQuestions.push(...lesson.questions);
      }
    });
    // Берем случайные 10 вопросов
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    setQuizQuestions(shuffled.slice(0, 10));
    setShowQuiz(true);
  };

  const handleQuizComplete = (score: number, livesLeft: number) => {
    setGameStats(prev => ({
      totalScore: prev.totalScore + score,
      gamesPlayed: prev.gamesPlayed + 1,
      bestScore: Math.max(prev.bestScore, score),
    }));
    
    setShowQuiz(false);
    
    // Если игрок проиграл все жизни
    if (livesLeft === 0) {
      setTimeout(() => {
        alert(`Игра окончена! Вы набрали ${score} очков.\nПопробуйте снова и улучшите результат!`);
      }, 500);
    } else {
      setTimeout(() => {
        alert(`Отлично! Вы набрали ${score} очков и сохранили ${livesLeft} жизней!`);
      }, 500);
    }
  };

  useEffect(() => {
    const completedCount = lessons.filter(lesson => lesson.completed).length;
    const newProgress = Math.round((completedCount / lessons.length) * 100);
    setProgress(newProgress);
  }, [lessons]);

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="container">
          <Dashboard 
            lessons={lessons}
            progress={progress}
          />

          <div className="game-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <TrophyIcon />
              </div>
              <div className="stat-info">
                <h3>{gameStats.bestScore}</h3>
                <p>Лучший счет</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">
                <AlertTriangleIcon />
              </div>
              <div className="stat-info">
                <h3>{gameStats.gamesPlayed}</h3>
                <p>Игр сыграно</p>
              </div>
            </div>
            {/* <div className="stat-card">
              <div className="stat-icon">
                <ZapIcon />
              </div>
              <div className="stat-info">
                <h3>{lessons.length}</h3>
                <p>Всего уроков</p>
              </div>
            </div> */}
          </div>

          {showQuiz ? (
            <QuizSection 
              questions={quizQuestions}
              onQuizComplete={handleQuizComplete}
            />
          ) : (
            <div className="quiz-container">
              <h2 className="quiz-title">
                <ZapIcon />
                Проверьте свои знания
              </h2>
              <p className="quiz-description">
                Пройдите викторину, чтобы закрепить материал. У вас есть 3 жизни!
              </p>
              <button 
                onClick={prepareQuizQuestions} 
                className="start-quiz-btn"
              >
                <ZapIcon />
                Начать викторину
              </button>
            </div>
          )}
          
          <div className="content-grid">
            <LessonsSection 
              lessons={lessons}
              activeLessonId={activeLessonId}
              onToggleLesson={toggleLesson}
              onToggleComplete={toggleComplete}
            />
            
            <div className="right-column">
              <CodeExamplesSection examples={codeExamples} />
              
              <div className="features">
                <h2>
                  <span className="section-icon">
                    <ZapIcon />
                  </span>
                  Преимущества изучения Python
                </h2>
                <ul className="features-list">
                  <li>
                    <span className="feature-icon">
                      <TerminalIcon />
                    </span>
                    <span>Простой и понятный синтаксис</span>
                  </li>
                  <li>
                    <span className="feature-icon">
                      <UsersIcon />
                    </span>
                    <span>Большое сообщество и поддержка</span>
                  </li>
                  <li>
                    <span className="feature-icon">
                      <AwardIcon />
                    </span>
                    <span>Широкие возможности для карьеры</span>
                  </li>
                </ul>
              </div>

              <div className="course-info">
                <h3>
                  <ZapIcon />
                  О курсе
                </h3>
                <p>Этот курс содержит {lessons.length} уроков по Python, от основ до продвинутых тем. Каждый урок включает:</p>
                <ul>
                  <li>Теоретический материал с примерами</li>
                  <li>Практические задания</li>
                  <li>Вопросы для самопроверки</li>
                  <li>Интерактивные примеры кода</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;