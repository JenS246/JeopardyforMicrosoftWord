import React, { useState, useEffect } from 'react';
import { Clue } from '../types';
import { CheckCircle2, XCircle, Eye } from 'lucide-react';

interface ClueModalProps {
  clue: Clue;
  categoryTitle: string;
  onResult: (correct: boolean) => void;
  onClose: () => void; // Fallback closure
}

export const ClueModal: React.FC<ClueModalProps> = ({ clue, categoryTitle, onResult }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  // Play a sound or animation could go here
  useEffect(() => {
    // Reset state when clue changes
    setShowAnswer(false);
  }, [clue]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-jeopardy-blue border-4 border-white shadow-2xl flex flex-col items-center text-center p-8 md:p-12 min-h-[50vh] justify-center">
        
        {/* Category Header */}
        <div className="absolute top-0 left-0 right-0 bg-jeopardy-dark text-white py-2 font-condensed uppercase tracking-widest text-lg md:text-xl border-b-2 border-white">
          {categoryTitle} - ${clue.value}
        </div>

        {/* The Clue Text */}
        <div className="flex-grow flex items-center justify-center py-12">
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl uppercase text-white leading-relaxed text-shadow tracking-wide">
            {clue.question}
          </h2>
        </div>

        {/* The Answer Reveal Section */}
        {showAnswer ? (
          <div className="w-full animate-in slide-in-from-bottom-10 fade-in duration-500">
            <div className="mb-8 p-6 bg-jeopardy-gold/20 border-l-4 border-jeopardy-gold text-jeopardy-gold text-xl md:text-3xl font-display uppercase tracking-wide">
              {clue.answer}
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center w-full">
              <span className="text-white/70 text-sm mb-2 md:mb-0 md:mr-4 font-condensed uppercase tracking-wider">
                How did you do?
              </span>
              <button
                onClick={() => onResult(true)}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-all transform hover:scale-105 shadow-lg"
              >
                <CheckCircle2 size={24} />
                Correct (+${clue.value})
              </button>
              <button
                onClick={() => onResult(false)}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider transition-all transform hover:scale-105 shadow-lg"
              >
                <XCircle size={24} />
                Incorrect (-${clue.value})
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setShowAnswer(true)}
            className="mt-8 flex items-center gap-2 bg-jeopardy-gold text-black px-10 py-4 rounded-full font-bold font-condensed uppercase tracking-widest hover:bg-yellow-300 transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(214,159,76,0.6)]"
          >
            <Eye size={24} />
            Show Answer
          </button>
        )}
      </div>
    </div>
  );
};