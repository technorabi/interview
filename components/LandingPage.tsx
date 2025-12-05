
import React from 'react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/interview/1920/1080"
          alt="AI Interviewer Background"
          className="w-full h-full object-cover filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
      </div>
      
      <div className="relative z-10 p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
          AI Interviewer: The 'Skill-Match' Platform
        </h1>
        
        <div className="mt-12 flex flex-col items-center">
            <div className="bg-black/50 backdrop-blur-sm p-8 rounded-lg shadow-2xl max-w-md">
                <h2 className="text-2xl font-bold text-white mb-2">Talk to Mirsis HR Interview Bot 👋</h2>
                <button
                    onClick={onStart}
                    className="mt-4 w-full bg-yellow-400 text-slate-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-300 transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg"
                >
                    Start Conversation
                </button>
                <p className="text-xs text-slate-400 mt-4">
                    By clicking on "Start Conversation" you agree to our Terms of Service and Privacy Policy.
                </p>
            </div>
        </div>

        <div className="mt-16 text-left max-w-3xl mx-auto bg-slate-900/50 backdrop-blur-sm p-6 rounded-lg">
            <h3 className="text-2xl font-bold text-yellow-400 mb-2">Core Value Proposition</h3>
            <p className="text-slate-300 leading-relaxed">
              Recruiters spend less time screening and more time hiring. Our platform automates the initial screening phase by instantly converting a job description into a high-quality, conversational video interview bot, providing a structured evaluation report immediately upon completion.
            </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
