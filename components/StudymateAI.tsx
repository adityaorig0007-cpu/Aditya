import React, { useState } from 'react';
import type { GroundingChunk } from '@google/genai';
import { getResearchAnalysis } from '../services/geminiService';
import Spinner from './Spinner';

interface ResearchResult {
    analysis: string;
    sources: GroundingChunk[];
}

interface StudymateAIProps {
    onInteraction?: () => void;
    isLocked?: boolean;
}

const StudymateAI: React.FC<StudymateAIProps> = ({ onInteraction, isLocked = false }) => {
    const [topic, setTopic] = useState('');
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<ResearchResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [interactionLogged, setInteractionLogged] = useState(false);

    const handleInteraction = () => {
        if (!interactionLogged && onInteraction) {
            onInteraction();
            setInteractionLogged(true);
        }
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        handleInteraction();
        if (isLocked) {
             setError("Your free research time has expired. Please upgrade to continue.");
             return;
        }

        if (!topic.trim() || !query.trim()) {
            setError('Please provide both a subject and a query.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await getResearchAnalysis(topic, query);
            setResult(response);
        } catch (err: any) {
            setError(err.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };
    
    // Simple markdown-to-html for bolding text between **
    const formatAnalysis = (text: string) => {
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, index) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={index}>{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    };

    return (
        <div>
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500">Studymate AI Research Assistant</h2>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Get AI-powered insights and analysis for your studies, backed by web search.</p>
                </div>

                <div className={`relative ${isLocked ? 'opacity-50' : ''}`}>
                    {isLocked && (
                        <div className="absolute inset-0 bg-gray-400/20 dark:bg-gray-800/20 backdrop-blur-sm z-10 flex items-center justify-center rounded-xl">
                            <div className="text-center p-4 bg-white dark:bg-gray-700 rounded-lg shadow-xl">
                                <h4 className="font-bold text-lg text-red-600 dark:text-red-400">Time Expired</h4>
                                <p className="text-gray-700 dark:text-gray-300">Please upgrade to continue your research.</p>
                            </div>
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800/50 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-4">
                        <div>
                            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Subject / Topic</label>
                            <input type="text" id="topic" value={topic} onChange={e => { setTopic(e.target.value); handleInteraction(); }}
                                placeholder="e.g., World War II, Photosynthesis"
                                disabled={isLocked}
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-200 dark:disabled:bg-gray-700/50" />
                        </div>
                         <div>
                            <label htmlFor="query" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Research Query</label>
                            <textarea id="query" value={query} onChange={e => { setQuery(e.target.value); handleInteraction(); }} rows={3}
                                placeholder="e.g., What were the primary causes of the war? or Explain the process of light-dependent reactions."
                                disabled={isLocked}
                                className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-200 dark:disabled:bg-gray-700/50" />
                        </div>
                        <div className="text-right">
                            <button type="submit" disabled={isLoading || isLocked}
                                className="inline-flex justify-center items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed">
                                {isLoading && <Spinner />}
                                {isLoading ? 'Analyzing...' : 'Get Analysis'}
                            </button>
                        </div>
                    </form>
                </div>


                {error && <div className="mt-6 p-4 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-md">{error}</div>}

                {result && (
                    <div className="mt-8 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Research Analysis</h3>
                        <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                           {formatAnalysis(result.analysis)}
                        </div>
                        
                        {result.sources.length > 0 && (
                            <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
                                <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-3">Sources from Google Search</h4>
                                <ul className="space-y-2 list-disc list-inside">
                                    {result.sources.map((source, index) => (
                                       source.web && (
                                         <li key={index}>
                                            <a href={source.web.uri} target="_blank" rel="noopener noreferrer"
                                                className="text-blue-600 dark:text-blue-400 hover:underline">
                                                {source.web.title || source.web.uri}
                                            </a>
                                        </li>
                                       )
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudymateAI;