// components/CodeExampleCard.tsx
import React, { useState } from 'react';
import type { CodeExample } from '../types';
import { PlayIcon } from './icon';

interface CodeExampleCardProps {
  example: CodeExample;
}

const CodeExampleCard: React.FC<CodeExampleCardProps> = ({ example }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState<string | null>(null);

  const runCode = () => {
    setIsRunning(true);
    setTimeout(() => {
      let result = '';
      switch (example.id) {
        case 1:
          result = 'Привет, мир!\nПрограмма успешно выполнена.';
          break;
        case 2:
          result = 'Сумма чисел: 15\nОперация завершена успешно.';
          break;
        case 3:
          result = 'Число 5 находится в списке\nЭлемент найден!';
          break;
        default:
          result = 'Код выполнен успешно!';
      }
      setOutput(result);
      setIsRunning(false);
    }, 1000);
  };

  return (
    <div className="code-example">
      <h4>{example.title}</h4>
      <pre className="example-code">{example.code}</pre>
      <p className="explanation">{example.explanation}</p>
      <div className="code-actions">
        <button onClick={runCode} disabled={isRunning}>
          <PlayIcon />
          {isRunning ? 'Выполняется...' : 'Выполнить код'}
        </button>
      </div>
      {output && (
        <div className="code-output">
          <h5>Результат:</h5>
          <pre>{output}</pre>
        </div>
      )}
    </div>
  );
};

export default CodeExampleCard;