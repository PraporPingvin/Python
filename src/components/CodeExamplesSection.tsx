// components/CodeExamplesSection.tsx
import React from 'react';
import type { CodeExample } from '../types';
import CodeExampleCard from './CodeExampleCard';
import { CodeIcon } from './icon';

interface CodeExamplesSectionProps {
  examples: CodeExample[];
}

const CodeExamplesSection: React.FC<CodeExamplesSectionProps> = ({ examples }) => {
  return (
    <div className="code-examples">
      <h2>
        <span className="section-icon">
          <CodeIcon />
        </span>
        Примеры кода
      </h2>
      <div className="examples-list">
        {examples.map(example => (
          <CodeExampleCard key={example.id} example={example} />
        ))}
      </div>
    </div>
  );
};

export default CodeExamplesSection;