
import React, { useState, useCallback } from 'react';
import { generateClaymationPrompt } from './services/geminiService';
import { SparklesIcon, ClipboardIcon, CheckIcon } from './components/Icons';

const App: React.FC = () => {
  const [topic, setTopic] = useState<string>('');
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleGenerate = useCallback(async () => {
    if (!topic.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');
    setIsCopied(false);

    try {
      const prompt = await generateClaymationPrompt(topic);
      setGeneratedPrompt(prompt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [topic, isLoading]);

  const handleCopy = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleGenerate();
    }
  };

  return (
    <div className="bg-orange-50 min-h-screen text-gray-800 antialiased">
      <div className="container mx-auto px-4 py-8 md:py-16 max-w-3xl">
        <header className="text-center mb-10">
          <div className="inline-block bg-orange-200 p-3 rounded-full mb-4">
              <SparklesIcon className="w-10 h-10 text-orange-600"/>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-900">Claymation Fact Prompt Generator</h1>
          <p className="text-lg text-orange-800 mt-2">
            Generate amazing video prompts about little-known facts in a whimsical claymation style!
          </p>
        </header>

        <main>
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-orange-200">
            <div className="mb-6">
              <label htmlFor="topic" className="block text-lg font-bold text-orange-900 mb-2">
                Enter a Topic
              </label>
              <input
                id="topic"
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="e.g., 'The deep sea' or 'Ancient Egypt'"
                className="w-full px-4 py-3 bg-orange-50 border-2 border-orange-200 rounded-xl focus:ring-4 focus:ring-orange-300 focus:border-orange-500 transition duration-300 ease-in-out text-lg"
                disabled={isLoading}
              />
            </div>
            
            <button
              onClick={handleGenerate}
              disabled={isLoading || !topic.trim()}
              className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white font-bold text-lg px-6 py-4 rounded-xl hover:bg-orange-600 disabled:bg-orange-300 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Molding your prompt...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-6 h-6" />
                  Generate Prompt
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mt-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl" role="alert">
              <strong className="font-bold">Oh no!</strong>
              <span className="block sm:inline ml-2">{error}</span>
            </div>
          )}

          {generatedPrompt && (
            <div className="mt-8 bg-white p-6 md:p-8 rounded-3xl shadow-lg border border-orange-200 relative">
              <h2 className="text-2xl font-bold text-orange-900 mb-4">Your Claymation Prompt</h2>
              <button
                onClick={handleCopy}
                className="absolute top-4 right-4 bg-orange-100 text-orange-700 p-2 rounded-lg hover:bg-orange-200 transition-colors duration-200"
                aria-label="Copy prompt"
              >
                {isCopied ? <CheckIcon className="w-5 h-5" /> : <ClipboardIcon className="w-5 h-5" />}
              </button>
              <div className="prose prose-orange max-w-none text-gray-700 whitespace-pre-wrap">
                {generatedPrompt}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
