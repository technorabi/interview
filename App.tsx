
import React, { useState } from 'react';
import { AppState, ExtractedJobData } from './types';
import LandingPage from './components/LandingPage';
import JobSpecCreator from './components/JobSpecCreator';
import EvaluationEngine from './components/EvaluationEngine';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [jobData, setJobData] = useState<ExtractedJobData | null>(null);

  const handleBotCreated = (data: ExtractedJobData) => {
    setJobData(data);
    // Automatically move to the evaluation engine after a bot is "created"
    // In a real app, this might be a separate navigation step.
    setAppState(AppState.EVALUATION); 
  };
  
  const renderContent = () => {
    switch (appState) {
      case AppState.LANDING:
        return <LandingPage onStart={() => setAppState(AppState.CREATE_BOT)} />;
      case AppState.CREATE_BOT:
        return <JobSpecCreator onBotCreated={handleBotCreated} />;
      case AppState.EVALUATION:
        // Pass the created job data to the evaluation engine
        // If the user navigates here directly, jobData might be null,
        // so a real app would need a way to load or select a job spec.
        return <EvaluationEngine 
                    jobData={jobData} 
                    onBackToCreate={() => {
                        setJobData(null);
                        setAppState(AppState.CREATE_BOT)
                    }} 
                />;
      default:
        return <LandingPage onStart={() => setAppState(AppState.CREATE_BOT)} />;
    }
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-50 font-sans">
      <main>{renderContent()}</main>
    </div>
  );
};

export default App;
