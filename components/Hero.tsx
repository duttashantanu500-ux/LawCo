
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

interface HeroProps {
  onSearch: (filters: { country?: string; practiceArea?: string }) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [aiInsight, setAiInsight] = useState<{ practice: string; country: string } | null>(null);

  const handleAiSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    const result = await geminiService.analyzeLegalQuery(query);
    setIsSearching(false);

    if (result) {
      setAiInsight({
        practice: result.suggestedPracticeArea,
        country: result.detectedCountry
      });
      onSearch({
        practiceArea: result.suggestedPracticeArea,
        country: result.detectedCountry === 'Global' ? '' : result.detectedCountry
      });
    }
  };

  return (
    <div className="relative bg-white pt-16 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block xl:inline">The world's premier</span>{' '}
            <span className="block text-indigo-600 xl:inline">Global Lawyer Network</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Connect with certified legal professionals in 100+ countries. 
            AI-powered matching finds the right expertise for your unique case.
          </p>
          
          <div className="mt-10 max-w-3xl mx-auto">
            <form onSubmit={handleAiSearch} className="relative group">
              <div className="flex items-center bg-white rounded-2xl shadow-xl border border-gray-100 p-2 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
                <div className="flex-1 flex items-center pl-4">
                  <i className="fas fa-sparkles text-indigo-500 mr-3"></i>
                  <input 
                    type="text" 
                    placeholder="Describe your legal issue (e.g., 'Need help starting a tech business in Germany')"
                    className="w-full bg-transparent border-none focus:ring-0 text-gray-700 py-4"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isSearching}
                  className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all flex items-center disabled:opacity-50"
                >
                  {isSearching ? (
                    <i className="fas fa-circle-notch fa-spin"></i>
                  ) : (
                    <>
                      <span className="hidden sm:inline">AI Match</span>
                      <i className="fas fa-arrow-right sm:ml-2"></i>
                    </>
                  )}
                </button>
              </div>
              
              {aiInsight && (
                <div className="absolute -bottom-12 left-0 right-0 text-center animate-fade-in">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 border border-indigo-200">
                    <i className="fas fa-check-circle mr-1"></i>
                    AI Suggestion: {aiInsight.practice} in {aiInsight.country}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
    </div>
  );
};

export default Hero;
