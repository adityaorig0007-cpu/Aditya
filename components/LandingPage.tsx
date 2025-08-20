import React, { useState } from 'react';
import StudymateAI from './StudymateAI';
import { useTheme } from '../contexts/ThemeContext';

interface LandingPageProps {
    onLoginClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick }) => {
    const [activeTab, setActiveTab] = useState<'pricing' | 'free'>('pricing');
    const { theme, toggleTheme } = useTheme();

    const getTabClass = (tabName: 'pricing' | 'free') => {
        return activeTab === tabName
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600';
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
            {/* Header */}
            <header className="bg-white/80 dark:bg-gray-800/80 shadow-md backdrop-blur-md sticky top-0 z-40">
                <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600 dark:text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 3.5c-1.1 0-2 .9-2 2s.9 2 2 2c.39 0 .74-.11 1.04-.31.81.25 1.46.9 1.71 1.71.2.3.31.65.31 1.04 0 1.1-.9 2-2 2s-2-.9-2-2c0-.39.11-.74.31-1.04-.25-.81-.9-1.46-1.71-1.71C10.3 7.61 9.96 7.5 9.57 7.5c-1.1 0-2 .9-2 2s.9 2 2 2c.39 0 .74-.11 1.04-.31.81.25 1.46.9 1.71 1.71.2.3.31.65.31 1.04 0 1.1-.9 2-2 2s-2-.9-2-2c0-.39.11-.74.31-1.04-.25-.81-.9-1.46-1.71-1.71C8.3 11.61 7.96 11.5 7.57 11.5c-1.1 0-2 .9-2 2s.9 2 2 2h9c1.1 0 2-.9 2-2s-.9-2-2-2c-.39 0-.74.11-1.04.31-.81-.25-1.46-.9-1.71-1.71-.2-.3-.31-.65-.31-1.04 0-1.1.9-2 2-2s2 .9 2 2c0 .39-.11-.74-.31 1.04.25.81.9 1.46 1.71 1.71.3.2.65.31 1.04.31 1.1 0 2-.9 2-2s-.9-2-2-2h-9c-1.1 0-2 .9-2 2s.9 2 2 2c.39 0 .74-.11 1.04-.31.81-.25 1.46.9 1.71-1.71.2-.3.31-.65.31-1.04 0-1.1-.9-2-2-2z"></path>
                        </svg>
                        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Intelliplan</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                         <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"
                            aria-label="Toggle theme"
                            >
                            {theme === 'light' ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            )}
                        </button>
                        <button
                            onClick={onLoginClick}
                            className="px-5 py-2 text-sm font-medium rounded-lg transition-colors duration-200 bg-blue-600 text-white hover:bg-blue-700"
                        >
                            Login / Sign Up
                        </button>
                    </div>
                </nav>
            </header>

            {/* Hero Section */}
            <section className="text-center py-20 px-6">
                <h2 className="text-5xl font-extrabold text-gray-900 dark:text-white">Empowering Education, Intelligently.</h2>
                <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    The ultimate platform for teachers and students, enhanced with AI to make learning and teaching more effective.
                </p>
                <button
                    onClick={onLoginClick}
                    className="mt-8 px-8 py-3 text-lg font-semibold rounded-lg transition-transform duration-200 bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105"
                >
                    Get Started
                </button>
            </section>

            {/* Tabbed Content */}
            <main className="container mx-auto px-6 py-12">
                <div className="flex justify-center mb-8">
                    <div className="p-1 rounded-lg bg-gray-200 dark:bg-gray-700/50 flex space-x-1">
                        <button onClick={() => setActiveTab('pricing')} className={`px-6 py-2 rounded-md font-semibold transition-colors ${getTabClass('pricing')}`}>
                            Pricing Plans
                        </button>
                        <button onClick={() => setActiveTab('free')} className={`px-6 py-2 rounded-md font-semibold transition-colors ${getTabClass('free')}`}>
                            Free Self-Study
                        </button>
                    </div>
                </div>

                {/* Pricing Plans */}
                {activeTab === 'pricing' && (
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Free Plan */}
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 flex flex-col">
                            <h3 className="text-2xl font-bold">Free</h3>
                            <p className="mt-2 text-gray-500 dark:text-gray-400">For self-study students.</p>
                            <p className="mt-6 text-4xl font-bold">₹0</p>
                            <ul className="mt-6 space-y-3 text-gray-600 dark:text-gray-300 flex-grow">
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>15 Mins AI Research/Day</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>3 Previous Year Qs</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>1 Mock Test</li>
                            </ul>
                            <button onClick={onLoginClick} className="mt-8 w-full py-3 font-semibold rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600">Sign Up for Free</button>
                        </div>
                        {/* Premium Plan */}
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-2xl border-2 border-blue-500 flex flex-col relative">
                           <span className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Most Popular</span>
                            <h3 className="text-2xl font-bold">Premium</h3>
                            <p className="mt-2 text-gray-500 dark:text-gray-400">For dedicated students.</p>
                            <div className="mt-6">
                                <p className="text-4xl font-bold">₹359<span className="text-lg font-medium text-gray-500 dark:text-gray-400">/mo</span></p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">or ₹149/week, or ₹1299/year</p>
                            </div>
                            <ul className="mt-6 space-y-3 text-gray-600 dark:text-gray-300 flex-grow">
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Everything in Free, plus:</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Unlimited AI Research</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Full Assignment Tracking</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>All Mock Tests & Analytics</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>All Previous Year Questions</li>
                            </ul>
                            <button className="mt-8 w-full py-3 font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700">Choose Premium</button>
                        </div>
                        {/* Pro Plan */}
                        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 flex flex-col">
                            <h3 className="text-2xl font-bold">Pro</h3>
                            <p className="mt-2 text-gray-500 dark:text-gray-400">For teachers & power users.</p>
                            <div className="mt-6">
                                <p className="text-4xl font-bold">₹799<span className="text-lg font-medium text-gray-500 dark:text-gray-400">/mo</span></p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">or ₹349/week, or ₹2599/year</p>
                            </div>
                            <ul className="mt-6 space-y-3 text-gray-600 dark:text-gray-300 flex-grow">
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Everything in Premium</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Full Teacher Dashboard</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Student Analytics</li>
                                <li className="flex items-center"><svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>Create & Manage Assignments</li>
                            </ul>
                            <button className="mt-8 w-full py-3 font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700">Choose Pro</button>
                        </div>
                    </div>
                )}

                {/* Free Self-Study */}
                {activeTab === 'free' && (
                    <div className="text-center bg-white dark:bg-gray-800 p-12 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">Start Your Free Journey</h3>
                        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                            Sign up for a free student account to access limited resources, including 15 minutes of AI research, 3 previous question papers, and 1 mock test.
                        </p>
                        <button
                            onClick={onLoginClick}
                            className="mt-8 px-8 py-3 text-lg font-semibold rounded-lg transition-transform duration-200 bg-blue-600 text-white hover:bg-blue-700 transform hover:scale-105"
                        >
                            Sign Up / Login for Free
                        </button>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-800 mt-20">
                <div className="container mx-auto px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                    &copy; {new Date().getFullYear()} Intelliplan. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;