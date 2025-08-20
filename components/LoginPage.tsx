import React, { useState } from 'react';
import type { Student } from '../types';
import { Role } from '../types';
import Modal from './Modal';

interface LoginPageProps {
  students: Student[];
  onLogin: (role: Role, student?: Student) => void;
  onSignUp: (data: { name: string; email: string; password: string }) => Student | null;
  onClose: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ students, onLogin, onSignUp, onClose }) => {
  const [activeRole, setActiveRole] = useState<Role>(Role.TEACHER);
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRoleChange = (role: Role) => {
    setActiveRole(role);
    setError('');
    setMode('login');
    setName('');
    setEmail('');
    setPassword('');
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (activeRole === Role.TEACHER) {
        onLogin(Role.TEACHER);
        return;
    }
    
    // Student Logic
    if (mode === 'login') {
        const student = students.find(s => s.email.toLowerCase() === email.toLowerCase() && s.password === password);
        if (student) {
            onLogin(Role.STUDENT, student);
        } else {
            setError('Invalid email or password.');
        }
    } else { // Signup
        if (!name.trim() || !email.trim() || !password.trim()) {
            setError('All fields are required for sign up.');
            return;
        }
        const newStudent = onSignUp({ name, email, password });
        if (newStudent) {
            onLogin(Role.STUDENT, newStudent); // Auto-login after successful signup
        } else {
            setError('An account with this email already exists.');
        }
    }
  };

  const getRoleButtonClass = (role: Role) => {
    return activeRole === role
      ? 'bg-blue-600 text-white'
      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600';
  };
  
  const getModeButtonClass = (buttonMode: 'login' | 'signup') => {
    return mode === buttonMode
        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300';
  }

  return (
    <Modal title="Welcome to Intelliplan" onClose={onClose}>
      <div className="space-y-6">
        <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">I am a...</label>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-gray-100 dark:bg-gray-900/50">
                <button onClick={() => handleRoleChange(Role.TEACHER)} className={`w-full py-2 rounded-md font-semibold transition-colors ${getRoleButtonClass(Role.TEACHER)}`}>
                    Teacher
                </button>
                <button onClick={() => handleRoleChange(Role.STUDENT)} className={`w-full py-2 rounded-md font-semibold transition-colors ${getRoleButtonClass(Role.STUDENT)}`}>
                    Student
                </button>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {activeRole === Role.STUDENT && (
            <>
                <div className="border-b border-gray-200 dark:border-gray-700">
                    <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                        <button type="button" onClick={() => { setMode('login'); setError('')}} className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-md ${getModeButtonClass('login')}`}>
                            Login
                        </button>
                        <button type="button" onClick={() => { setMode('signup'); setError('')}} className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-md ${getModeButtonClass('signup')}`}>
                            Sign Up
                        </button>
                    </nav>
                </div>
              
              {mode === 'signup' && (
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
                    <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required={mode === 'signup'} />
                </div>
              )}
               <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                 <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
            </>
          )}

          {error && <p className="text-sm text-red-600 dark:text-red-400 text-center">{error}</p>}

          <div>
            <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              {activeRole === Role.TEACHER ? 'Login as Teacher' : (mode === 'login' ? 'Login' : 'Create Account')}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default LoginPage;