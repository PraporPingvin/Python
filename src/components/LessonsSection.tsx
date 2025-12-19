// components/LessonsSection.tsx
import React from 'react';
import type { Lesson } from '../types';
import LessonCard from './LessonCard';
import { BookOpenIcon } from './icon';

interface LessonsSectionProps {
  lessons: Lesson[];
  activeLessonId: number;
  onToggleLesson: (id: number) => void;
  onToggleComplete: (id: number) => void;
}

const LessonsSection: React.FC<LessonsSectionProps> = ({
  lessons,
  activeLessonId,
  onToggleLesson,
  onToggleComplete,
}) => {
  return (
    <div className="lessons-section">
      <h2>
        <span className="section-icon">
          <BookOpenIcon />
        </span>
        Уроки по Python
      </h2>
      <div className="lessons-list">
        {lessons.map(lesson => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            isActive={activeLessonId === lesson.id}
            onClick={() => onToggleLesson(lesson.id)}
            onToggleComplete={() => onToggleComplete(lesson.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default LessonsSection;