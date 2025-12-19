// components/LessonCard.tsx
import React from 'react';
import type { Lesson } from '../types';
import { CheckCircleIcon, ChevronRightIcon } from './icon';

interface LessonCardProps {
  lesson: Lesson;
  isActive: boolean;
  onClick: () => void;
  onToggleComplete: () => void;
}

const LessonCard: React.FC<LessonCardProps> = ({
  lesson,
  isActive,
  onClick,
  onToggleComplete,
}) => {
  return (
    <div className={`lesson-card ${isActive ? 'active' : ''}`}>
      <div className="lesson-card-header">
        <div className="lesson-checkbox" onClick={onToggleComplete}>
          {lesson.completed ? (
            <CheckCircleIcon />
          ) : (
            <div className="empty-circle" />
          )}
        </div>
        <h3 onClick={onClick} className="lesson-title">{lesson.title}</h3>
        <div className={`chevron ${isActive ? 'rotated' : ''}`}>
          <ChevronRightIcon />
        </div>
      </div>
      {isActive && (
        <div className="lesson-content">
          <p>{lesson.description}</p>
          <pre className="lesson-code">{lesson.content}</pre>
        </div>
      )}
    </div>
  );
};

export default LessonCard;