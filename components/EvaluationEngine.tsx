
import React, { useState, useEffect } from 'react';
import { ExtractedJobData, Interview, EvaluationReportData } from '../types';
import { evaluateCandidate } from '../services/geminiService';
import EvaluationReport from './EvaluationReport';
import Loader from './Loader';

interface EvaluationEngineProps {
  jobData: ExtractedJobData | null;
  onBackToCreate: () => void;
}

const mockInterviews: Interview[] = [
  {
    id: '1',
    candidateName: 'Priya Sharma',
    date: '2024-07-28',
    transcript: "Interviewer: Can you tell me about your experience with React? \nPriya: Absolutely. I have over 5 years of professional experience with React, building complex single-page applications. I'm proficient with state management libraries like Redux and Zustand, and I've led the migration of a large legacy application to a modern React codebase. I also have experience with Next.js for server-side rendering. \nInterviewer: Great. How do you approach performance optimization? \nPriya: I focus on memoization using useMemo and useCallback, code-splitting with React.lazy, and virtualizing long lists. I'm also diligent about analyzing bundle sizes and identifying performance bottlenecks using React Profiler."
  },
  {
    id: '2',
    candidateName: 'Ben Carter',
    date: '2024-07-27',
    transcript: "Interviewer: Can you tell me about your experience with React? \nBen: I've used React for a few personal projects. I learned it in a bootcamp about a year ago. I'm familiar with functional components and hooks like useState and useEffect. I'm still learning about more advanced topics but I'm a quick learner. \nInterviewer: How do you approach performance optimization? \nBen: I'm not super familiar with that yet. I think I read something about it once but haven't had to apply it in my projects so far. I'd be eager to learn though."
  }
];

const EvaluationEngine: React.FC<EvaluationEngineProps> = ({ jobData, onBackToCreate }) => {
  const [selectedInterview, setSelectedInterview] = useState<Interview | null>(null);
  const [report, setReport] = useState<EvaluationReportData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Reset state when jobData changes
    setSelectedInterview(null);
    setReport(null);
  }, [jobData]);

  if (!jobData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-4">
        <h2 className="text-2xl text-slate-300 mb-4">No Job Specification Loaded</h2>
        <p className="text-slate-400 mb-6">Please create an interview bot first to evaluate candidates.</p>
        <button
          onClick={onBackToCreate}
          className="bg-yellow-400 text-slate-900 font-bold py-2 px-6 rounded-lg hover:bg-yellow-300 transition-colors"
        >
          Create New Interview Bot
        </button>
      </div>
    );
  }

  const handleSelectInterview = async (interview: Interview) => {
    setSelectedInterview(interview);
    setReport(null);
    setError(null);
    setIsLoading(true);
    try {
      const evaluationReport = await evaluateCandidate(jobData, interview.transcript);
      setReport(evaluationReport);
    } catch (err: any) {
      setError(err.message || "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white">Step 3: Evaluation Engine</h1>
          <p className="text-slate-400 mt-2 text-lg">Analyze interview transcripts against the job specification.</p>
        </div>
        <button
          onClick={onBackToCreate}
          className="bg-slate-700 text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-600 transition-colors text-sm"
        >
          &larr; Create New Bot
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-slate-800 p-6 rounded-lg shadow-2xl">
          <h2 className="text-xl font-bold mb-4 text-yellow-400">Completed Interviews</h2>
          <div className="space-y-3">
            {mockInterviews.map(interview => (
              <button
                key={interview.id}
                onClick={() => handleSelectInterview(interview)}
                disabled={isLoading}
                className={`w-full text-left p-4 rounded-md transition-colors ${
                  selectedInterview?.id === interview.id
                    ? 'bg-yellow-500 text-slate-900'
                    : 'bg-slate-700 hover:bg-slate-600'
                } disabled:opacity-50 disabled:cursor-wait`}
              >
                <p className="font-bold">{interview.candidateName}</p>
                <p className="text-sm opacity-80">{interview.date}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-slate-800 p-6 rounded-lg shadow-2xl min-h-[400px] flex flex-col justify-center items-center">
          {isLoading && (
            <div className="text-center">
              <Loader />
              <p className="mt-4 text-slate-400">Generating evaluation for {selectedInterview?.candidateName}...</p>
            </div>
          )}
          {!isLoading && error && (
            <div className="text-center text-red-400">
              <h3 className="font-bold text-lg mb-2">Evaluation Failed</h3>
              <p>{error}</p>
            </div>
          )}
          {!isLoading && !error && report && selectedInterview && (
            <EvaluationReport report={report} candidateName={selectedInterview.candidateName} />
          )}
          {!isLoading && !report && !error && (
            <div className="text-center text-slate-400">
              <h3 className="font-bold text-lg">Select an Interview</h3>
              <p>Choose a candidate from the list to view their evaluation report.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EvaluationEngine;
