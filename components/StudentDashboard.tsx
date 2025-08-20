import React, { useState, useEffect } from 'react';
import type { Student, StudentAssignment } from '../types';
import StudymateAI from './StudymateAI';
import PreviousQuestions from './PreviousQuestions';
import MockTests from './MockTests';
import UpgradeModal from './UpgradeModal';
import { MOCK_PREVIOUS_QUESTIONS, MOCK_MOCK_TESTS, FREE_PLAN_LIMITS } from '../constants';

interface StudentDashboardProps {
  student: Student;
  onTimeUpdate: (time: number | null) => void;
}

const AssignmentCard: React.FC<{ studentAssignment: StudentAssignment }> = ({ studentAssignment }) => {
  const { assignment, status, evaluation } = studentAssignment;
  const isGraded = status === 'Graded';
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-5 border-l-4 border-blue-500 transition-transform hover:scale-[1.02] duration-300">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">{assignment.title}</h3>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
            isGraded ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
          }`}>{status}</span>
      </div>
      <p className="text-gray-600 dark:text-gray-400 mt-2">{assignment.description}</p>
      <p className="text-sm text-gray-500 mt-3">Due: {assignment.dueDate}</p>
      
      {isGraded && evaluation && (
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h4 className="font-semibold text-lg text-gray-700 dark:text-gray-200">Evaluation</h4>
          <div className="mt-2 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
             <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">Grade: {evaluation.grade}</p>
             <p className="text-gray-600 dark:text-gray-300 mt-2"><span className="font-semibold">Teacher's Feedback:</span> {evaluation.feedback}</p>
          </div>
        </div>
      )}
    </div>
  );
};

type ActiveTab = 'dashboard' | 'messages' | 'previousQuestions' | 'mockTests' | 'resources';

const StudentDashboard: React.FC<StudentDashboardProps> = ({ student, onTimeUpdate }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [timer, setTimer] = useState(FREE_PLAN_LIMITS.RESEARCH_TIME_SECONDS);
  const [timerActive, setTimerActive] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prevTime => prevTime - 1);
      }, 1000);
    } else if (timer <= 0) {
      setTimerActive(false);
      setShowUpgradeModal(true);
    }
    return () => {
      if(interval) clearInterval(interval);
    };
  }, [timerActive, timer]);

  useEffect(() => {
    if (student.plan === 'free') {
        onTimeUpdate(timer);
    }
    return () => onTimeUpdate(null); // Cleanup on unmount
  }, [timer, student.plan, onTimeUpdate]);
  
  const handleAiInteraction = () => {
    if (student.plan === 'free' && !timerActive && timer > 0) {
        setTimerActive(true);
    }
  };
  
  const isAiLocked = student.plan === 'free' && timer <= 0;

  const renderContent = () => {
    const contentWrapper = (title: string, children: React.ReactNode) => (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{title}</h2>
          {children}
      </div>
    );

    switch (activeTab) {
      case 'resources':
        return <StudymateAI isLocked={isAiLocked} onInteraction={handleAiInteraction} />;
      case 'messages':
        return contentWrapper('Messages from Your Teacher',
             <div className="space-y-4">
                {student.messages.length > 0 ? (
                    student.messages.map((message, index) => (
                        <div key={index} className="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500 p-4 rounded-r-lg">
                           <p className="text-gray-800 dark:text-gray-200">{message}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 dark:text-gray-400">You have no new messages.</p>
                )}
            </div>
        );
      case 'previousQuestions':
        return <PreviousQuestions papers={MOCK_PREVIOUS_QUESTIONS} plan={student.plan} />;
      case 'mockTests':
        return <MockTests tests={MOCK_MOCK_TESTS} plan={student.plan} />;
      case 'dashboard':
      default:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Your Assignments</h2>
            {student.assignments.length > 0 ? (
                student.assignments.map(sa => (
                    <AssignmentCard key={sa.assignment.id} studentAssignment={sa} />
                ))
            ) : (
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center border border-gray-200 dark:border-gray-700">
                    <p className="text-gray-500 dark:text-gray-400">You have no assignments.</p>
                </div>
            )}
          </div>
        );
    }
  };

  const getTabClass = (tabName: ActiveTab) => {
    return activeTab === tabName
      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300';
  };

  return (
    <div>
      <div className="flex items-center space-x-4 mb-8">
        <img src={student.avatar} alt={student.name} className="w-20 h-20 rounded-full" />
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome, {student.name}!</h1>
          <div className="flex items-center space-x-2">
            <p className="text-gray-500 dark:text-gray-400">Here's your academic dashboard.</p>
            <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 capitalize">{student.plan} Plan</span>
          </div>
        </div>
      </div>
      
      <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          <button onClick={() => setActiveTab('dashboard')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('dashboard')}`}>
            Dashboard
          </button>
           <button onClick={() => setActiveTab('messages')} className={`relative whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('messages')}`}>
            Messages
            {student.messages.length > 0 && (
                <span className="absolute top-3 -right-4 ml-2 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {student.messages.length}
                </span>
            )}
          </button>
          <button onClick={() => setActiveTab('previousQuestions')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('previousQuestions')}`}>
            Previous Questions
          </button>
          <button onClick={() => setActiveTab('mockTests')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('mockTests')}`}>
            Mock Tests
          </button>
          <button onClick={() => setActiveTab('resources')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('resources')}`}>
            Resources
          </button>
        </nav>
      </div>

      <div>
        {renderContent()}
      </div>

      {showUpgradeModal && (
        <UpgradeModal onClose={() => setShowUpgradeModal(false)} />
      )}
    </div>
  );
};

export default StudentDashboard;