
import React from 'react';
import { EvaluationReportData } from '../types';

interface EvaluationReportProps {
  report: EvaluationReportData;
  candidateName: string;
}

const FitScoreCircle: React.FC<{ score: number }> = ({ score }) => {
  const circumference = 2 * Math.PI * 52; // 2 * pi * radius
  const offset = circumference - (score / 100) * circumference;

  let colorClass = 'text-green-400';
  if (score < 70) colorClass = 'text-yellow-400';
  if (score < 40) colorClass = 'text-red-400';

  return (
    <div className="relative w-32 h-32">
      <svg className="w-full h-full" viewBox="0 0 120 120">
        <circle
          className="text-slate-700"
          strokeWidth="10"
          stroke="currentColor"
          fill="transparent"
          r="52"
          cx="60"
          cy="60"
        />
        <circle
          className={`${colorClass} transition-all duration-1000 ease-out`}
          strokeWidth="10"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r="52"
          cx="60"
          cy="60"
          transform="rotate(-90 60 60)"
        />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center text-3xl font-bold ${colorClass}`}>
        {score}
      </span>
    </div>
  );
};

const ReportSection: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactNode }> = ({ title, children, icon }) => (
    <div className="bg-slate-700 p-4 rounded-lg">
        <h4 className="flex items-center text-lg font-bold text-slate-200 mb-3">
            <span className="mr-2">{icon}</span>
            {title}
        </h4>
        {children}
    </div>
);

const EvaluationReport: React.FC<EvaluationReportProps> = ({ report, candidateName }) => {
  return (
    <div className="w-full animate-fade-in text-left">
      <h2 className="text-2xl font-bold mb-6 text-center">Evaluation Report: {candidateName}</h2>
      
      <div className="flex flex-col md:flex-row items-center gap-6 mb-6 bg-slate-700 p-6 rounded-lg">
        <FitScoreCircle score={report.fitScore} />
        <div className="flex-1">
            <h3 className="font-bold text-xl text-yellow-400">Overall Fit Score</h3>
            <p className="text-slate-300 mt-2">{report.summary}</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ReportSection title="Strengths" icon={<CheckIcon />}>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
                {report.strengths.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </ReportSection>

        <ReportSection title="Concerns" icon={<XIcon />}>
            <ul className="list-disc list-inside text-slate-300 space-y-2">
                {report.concerns.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </ReportSection>

        <div className="md:col-span-2">
            <ReportSection title="Suggested Follow-up Questions" icon={<QuestionMarkIcon />}>
                <ul className="list-disc list-inside text-slate-300 space-y-2">
                    {report.suggestedQuestions.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
            </ReportSection>
        </div>
      </div>
    </div>
  );
};


const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const XIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const QuestionMarkIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.546-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export default EvaluationReport;
