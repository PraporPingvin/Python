// components/Dashboard.tsx
import React from 'react';
import type { Lesson } from '../types';
import { BookOpenIcon, CheckCircleIcon, ZapIcon } from './icon';
import StatCard from './StatCard';
import ProgressBar from './ProgressBar';

interface DashboardProps {
  lessons: Lesson[];
  progress: number;
}

const Dashboard: React.FC<DashboardProps> = ({ lessons, progress }) => {
  const completedCount = lessons.filter(l => l.completed).length;

  return (
    <div className="dashboard">
      <div className="stats">
        <StatCard 
          icon={<BookOpenIcon />}
          value={lessons.length}
          label="Уроков"
        />
        <StatCard 
          icon={<CheckCircleIcon />}
          value={completedCount}
          label="Выполнено"
        />
        <StatCard 
          icon={<ZapIcon />}
          value={`${progress}%`}
          label="Прогресс"
        />
      </div>

      <ProgressBar progress={progress} />
    </div>
  );
};

export default Dashboard;