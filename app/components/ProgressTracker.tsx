import React from 'react';

interface ProgressTrackerProps {
  completedLessons: string[];
  currentLesson: string | null;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ completedLessons, currentLesson }) => {
  const allLessons = [
    'HTML Introduction and Structure',
    'HTML Elements and Tags', 
    'CSS Introduction and Syntax',
    'CSS Selectors',
    'JavaScript Introduction',
    'DOM Manipulation'
  ];

  const progress = (completedLessons.length / allLessons.length) * 100;

  return (
    <div className="progress-tracker">
      <h3>📊 Your Progress</h3>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <p>{completedLessons.length} of {allLessons.length} lessons completed</p>
      
      <div className="lesson-status">
        {allLessons.map(lesson => (
          <div key={lesson} className={`lesson-item ${
            completedLessons.includes(lesson) ? 'completed' : 
            currentLesson === lesson ? 'current' : 'pending'
          }`}>
            <span className="status-icon">
              {completedLessons.includes(lesson) ? '✅' : 
               currentLesson === lesson ? '🔄' : '⭕'}
            </span>
            {lesson}
          </div>
        ))}
      </div>

      <style jsx>{`
        .progress-tracker {
          background: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          margin-bottom: 20px;
        }

        .progress-bar {
          width: 100%;
          height: 20px;
          background: #e0e0e0;
          border-radius: 10px;
          overflow: hidden;
          margin: 10px 0;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4caf50, #8bc34a);
          transition: width 0.3s ease;
        }

        .lesson-status {
          margin-top: 15px;
        }

        .lesson-item {
          display: flex;
          align-items: center;
          padding: 8px;
          margin: 5px 0;
          border-radius: 5px;
          font-size: 14px;
        }

        .lesson-item.completed {
          background: #e8f5e8;
          color: #2e7d32;
        }

        .lesson-item.current {
          background: #fff3e0;
          color: #f57c00;
        }

        .lesson-item.pending {
          background: #f5f5f5;
          color: #666;
        }

        .status-icon {
          margin-right: 10px;
          font-size: 16px;
        }
      `}</style>
    </div>
  );
};

export default ProgressTracker;