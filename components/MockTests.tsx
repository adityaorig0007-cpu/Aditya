import React, { useState } from 'react';
import type { MockTest, Student } from '../types';
import Modal from './Modal';
import { FREE_PLAN_LIMITS } from '../constants';

interface MockTestsProps {
    tests: MockTest[];
    plan: Student['plan'];
}

const MockTestRunner: React.FC<{ test: MockTest; onClose: () => void }> = ({ test, onClose }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [showScore, setShowScore] = useState(false);

    const currentQuestion = test.questions[currentQuestionIndex];

    const handleAnswerSelect = (questionId: string, answerIndex: number) => {
        setAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
    };
    
    const handleNext = () => {
        if (currentQuestionIndex < test.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };
    
    const handlePrevious = () => {
         if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const handleSubmit = () => {
        setShowScore(true);
    };
    
    const calculateScore = () => {
        return test.questions.reduce((score, question) => {
            if (answers[question.id] === question.correctAnswerIndex) {
                return score + 1;
            }
            return score;
        }, 0);
    };

    if (showScore) {
        const score = calculateScore();
        return (
             <div className="text-center">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Test Complete!</h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 mt-4">
                    Your score: <span className="font-bold text-blue-600 dark:text-blue-400">{score}</span> / {test.questions.length}
                </p>
                <div className="mt-8">
                     <button onClick={onClose} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        Close
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div>
            <div className="mb-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">Question {currentQuestionIndex + 1} of {test.questions.length}</p>
                <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mt-2">{currentQuestion.text}</h4>
            </div>
            
            <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                    <label key={index} className="flex items-center p-3 w-full rounded-lg border border-gray-300 dark:border-gray-600 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                            type="radio"
                            name={`question-${currentQuestion.id}`}
                            checked={answers[currentQuestion.id] === index}
                            onChange={() => handleAnswerSelect(currentQuestion.id, index)}
                            className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="ml-3 text-gray-700 dark:text-gray-300">{option}</span>
                    </label>
                ))}
            </div>

            <div className="mt-8 flex justify-between items-center">
                 <button onClick={handlePrevious} disabled={currentQuestionIndex === 0}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed">
                    Previous
                </button>
                {currentQuestionIndex === test.questions.length - 1 ? (
                     <button onClick={handleSubmit} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                        Submit Test
                    </button>
                ) : (
                    <button onClick={handleNext} 
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                        Next
                    </button>
                )}
            </div>
        </div>
    );
};


const MockTests: React.FC<MockTestsProps> = ({ tests, plan }) => {
    const [activeTest, setActiveTest] = useState<MockTest | null>(null);

    return (
        <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Mock Tests</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {tests.map((test, index) => {
                    const isLocked = plan === 'free' && index >= FREE_PLAN_LIMITS.MOCK_TESTS;
                    return (
                        <div key={test.id} className={`bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col justify-between ${isLocked ? 'opacity-60' : ''}`}>
                             <div>
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white">{test.subject}</h3>
                                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-2">
                                    <div className="flex items-center space-x-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" /></svg>
                                        <span>{test.duration} minutes</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" /></svg>
                                        <span>{test.questions.length} questions</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-6">
                                <button onClick={() => !isLocked && setActiveTest(test)} disabled={isLocked} className="w-full px-4 py-2 font-semibold rounded-lg transition-colors bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed">
                                    {isLocked ? (
                                        <span className="flex items-center justify-center">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                                            Upgrade
                                        </span>
                                    ) : 'Start Test' }
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {activeTest && (
                <Modal title={activeTest.subject} onClose={() => setActiveTest(null)}>
                    <MockTestRunner test={activeTest} onClose={() => setActiveTest(null)} />
                </Modal>
            )}
        </div>
    );
};

export default MockTests;