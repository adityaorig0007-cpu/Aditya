import React from 'react';
import type { Role, Student } from '../types';
import { Role as RoleEnum } from '../types';
import { useTheme } from '../contexts/ThemeContext';

interface HeaderProps {
  onLogout: () => void;
  user: { role: Role; studentId?: number; plan?: Student['plan'] };
  studentName?: string;
  researchTimeLeft?: number | null;
}

const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

const Header: React.FC<HeaderProps> = ({ onLogout, user, studentName, researchTimeLeft }) => {
  const { theme, toggleTheme } = useTheme();
  const loggedInAs = user.role === RoleEnum.TEACHER ? 'Teacher' : studentName || 'Student';

  const showTimer = user.role === RoleEnum.STUDENT && user.plan === 'free' && researchTimeLeft !== null;

  return (
    <header className="bg-white/80 dark:bg-gray-800/80 shadow-md backdrop-blur-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600 dark:text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3.5c-1.1 0-2 .9-2 2s.9 2 2 2c.39 0 .74-.11 1.04-.31.81.25 1.46.9 1.71 1.71.2.3.31.65.31 1.04 0 1.1-.9 2-2 2s-2-.9-2-2c0-.39.11-.74.31-1.04-.25-.81-.9-1.46-1.71-1.71C10.3 7.61 9.96 7.5 9.57 7.5c-1.1 0-2 .9-2 2s.9 2 2 2c.39 0 .74-.11 1.04-.31.81.25 1.46.9 1.71 1.71.2.3.31.65.31 1.04 0 1.1-.9 2-2 2s-2-.9-2-2c0-.39.11-.74.31-1.04-.25-.81-.9-1.46-1.71-1.71C8.3 11.61 7.96 11.5 7.57 11.5c-1.1 0-2 .9-2 2s.9 2 2 2h9c1.1 0 2-.9 2-2s-.9-2-2-2c-.39 0-.74.11-1.04.31-.81-.25-1.46-.9-1.71-1.71-.2-.3-.31-.65-.31-1.04 0-1.1.9-2 2-2s2 .9 2 2c0 .39-.11-.74-.31 1.04.25.81.9 1.46 1.71 1.71.3.2.65.31 1.04.31 1.1 0 2-.9 2-2s-.9-2-2-2h-9c-1.1 0-2 .9-2 2s.9 2 2 2c.39 0 .74-.11 1.04-.31.81-.25 1.46.9 1.71-1.71.2-.3.31-.65.31-1.04 0-1.1-.9-2-2-2z"></path>
            </svg>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Intelliplan</h1>
          </div>
          <div className="flex items-center space-x-4">
             {showTimer && (
                <div className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300 text-sm font-semibold px-3 py-1 rounded-full flex items-center space-x-2">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
                    <span>{formatTime(researchTimeLeft!)}</span>
                </div>
             )}
            <div className="text-sm text-gray-500 dark:text-gray-400">
                Logged in as: <span className="font-semibold text-gray-800 dark:text-gray-200">{loggedInAs}</span>
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              )}
            </button>
            <button
                onClick={onLogout}
                className="px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
            >
                Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;