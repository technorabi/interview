
import React, { useState } from 'react';
import { ExtractedJobData } from '../types';
import { extractJobDetails } from '../services/geminiService';
import Loader from './Loader';

interface JobSpecCreatorProps {
  onBotCreated: (data: ExtractedJobData) => void;
}

const JobSpecCreator: React.FC<JobSpecCreatorProps> = ({ onBotCreated }) => {
  const [jobDescription, setJobDescription] = useState('');
  const [extractedData, setExtractedData] = useState<ExtractedJobData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) {
      setError('Please paste a job description.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setExtractedData(null);
    try {
      const data = await extractJobDetails(jobDescription);
      setExtractedData(data);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateBot = () => {
    if (extractedData) {
      onBotCreated(extractedData);
    }
  };

  const renderExtractedData = () => {
    if (!extractedData) return null;
    return (
      <div className="mt-8 bg-slate-800 p-6 rounded-lg animate-fade-in">
        <h3 className="text-2xl font-bold mb-4 text-yellow-400">Extracted Job Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <div className="bg-slate-700 p-4 rounded-md">
            <h4 className="font-bold text-lg text-slate-200">{extractedData.jobTitle}</h4>
            <p className="text-slate-400">{extractedData.companyName}</p>
            <p className="text-slate-400 mt-1">{extractedData.location}</p>
            <p className="text-slate-400 mt-1">{extractedData.salaryRange}</p>
          </div>
          <div className="bg-slate-700 p-4 rounded-md">
            <h4 className="font-bold text-lg text-slate-200">Responsibilities</h4>
            <ul className="list-disc list-inside text-slate-300 mt-2 space-y-1">
              {extractedData.responsibilities.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className="bg-slate-700 p-4 rounded-md">
            <h4 className="font-bold text-lg text-slate-200">Must-Have Requirements</h4>
            <ul className="list-disc list-inside text-slate-300 mt-2 space-y-1">
              {extractedData.mustHaveRequirements.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className="bg-slate-700 p-4 rounded-md">
            <h4 className="font-bold text-lg text-slate-200">Nice-to-Have Requirements</h4>
            <ul className="list-disc list-inside text-slate-300 mt-2 space-y-1">
              {extractedData.niceToHaveRequirements.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-8 text-center">
            <p className="text-green-400 mb-4">Data extracted successfully. Please review and confirm.</p>
            <button
                onClick={handleCreateBot}
                className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-green-500 transition-all duration-300"
            >
                Create Interview Bot & Proceed
            </button>
        </div>
      </div>
    );
  };


  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl mx-auto text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-2">Step 1: Create Your Interview Bot</h1>
        <p className="text-slate-400 mb-8 text-lg">Transform a job description into a structured AI interviewer.</p>

        <div className="bg-slate-800 p-6 rounded-lg shadow-2xl">
          <label htmlFor="job-description" className="block text-xl font-bold text-left mb-2 text-slate-200">
            Paste Job Description
          </label>
          <textarea
            id="job-description"
            rows={12}
            className="w-full p-4 bg-slate-900 border-2 border-slate-600 rounded-md focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition-colors text-slate-200"
            placeholder="Paste the full job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            disabled={isLoading}
          />

          {error && <p className="text-red-400 mt-4">{error}</p>}
          
          <button
            onClick={handleAnalyze}
            disabled={isLoading || !!extractedData}
            className="mt-6 w-full bg-yellow-400 text-slate-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-300 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? <Loader /> : 'Analyze & Structure Data'}
          </button>
        </div>
        
        {isLoading && <div className="mt-8"><Loader /> <p className="mt-2 text-slate-400">Analyzing job description...</p></div>}
        
        {renderExtractedData()}
      </div>
    </div>
  );
};

export default JobSpecCreator;
