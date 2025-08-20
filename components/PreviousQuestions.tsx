import React from 'react';
import type { PreviousQuestionPaper, Student } from '../types';
import { FREE_PLAN_LIMITS } from '../constants';

interface PreviousQuestionsProps {
    papers: PreviousQuestionPaper[];
    plan: Student['plan'];
}

const PreviousQuestions: React.FC<PreviousQuestionsProps> = ({ papers, plan }) => {
    return (
        <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Previous Year Questions</h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
                 <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                    {papers.map((paper, index) => {
                        const isLocked = plan === 'free' && index >= FREE_PLAN_LIMITS.PREVIOUS_QUESTIONS;

                        return (
                            <li key={paper.id} className={`p-4 sm:p-6 flex justify-between items-center ${isLocked ? 'opacity-50' : ''}`}>
                                <div>
                                    <p className="text-lg font-semibold text-gray-800 dark:text-gray-100">{paper.subject} - {paper.year}</p>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Official Question Paper</p>
                                </div>
                                {isLocked ? (
                                    <button
                                        disabled
                                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                                        Upgrade
                                    </button>
                                ) : (
                                    <a
                                        href={paper.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.022 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" /></svg>
                                        View
                                    </a>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default PreviousQuestions;