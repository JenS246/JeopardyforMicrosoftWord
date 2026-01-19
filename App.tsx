import React, { useState, useMemo } from 'react';
import { GAME_DATA } from './data/gameData';
import { GameBoard } from './components/GameBoard';
import { ClueModal } from './components/ClueModal';
import { GameState, Clue } from './types';
import { Trophy, RotateCcw, Play } from 'lucide-react';

const INITIAL_STATE: GameState = {
  score: 0,
  answeredClueIds: [],
  currentScreen: 'INTRO',
  activeClue: null,
  activeCategoryTitle: null,
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);

  const totalClues = useMemo(() => {
    return GAME_DATA.reduce((acc, cat) => acc + cat.clues.length, 0);
  }, []);

  const handleStartGame = () => {
    setGameState(prev => ({ ...prev, currentScreen: 'BOARD' }));
  };

  const handleClueClick = (categoryId: string, clueId: string) => {
    const category = GAME_DATA.find(c => c.id === categoryId);
    const clue = category?.clues.find(c => c.id === clueId);

    if (category && clue) {
      setGameState(prev => ({
        ...prev,
        currentScreen: 'CLUE',
        activeClue: clue,
        activeCategoryTitle: category.title
      }));
    }
  };

  const handleClueResult = (correct: boolean) => {
    setGameState(prev => {
      const activeClueValue = prev.activeClue?.value || 0;
      const newScore = correct ? prev.score + activeClueValue : prev.score - activeClueValue;
      const newAnsweredIds = [...prev.answeredClueIds, prev.activeClue!.id];
      
      const isGameEnd = newAnsweredIds.length === totalClues;

      return {
        ...prev,
        score: newScore,
        answeredClueIds: newAnsweredIds,
        currentScreen: isGameEnd ? 'END' : 'BOARD',
        activeClue: null,
        activeCategoryTitle: null
      };
    });
  };

  const handleRestart = () => {
    setGameState(INITIAL_STATE);
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col font-sans">
      
      {/* Header / Scoreboard - Always visible except on Intro */}
      {gameState.currentScreen !== 'INTRO' && (
        <header className="bg-black border-b-2 border-jeopardy-gold p-4 sticky top-0 z-30 shadow-lg">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-jeopardy-gold font-condensed uppercase tracking-widest text-lg md:text-2xl hidden md:block">
              Paralegal Word Practice
            </h1>
            <div className="flex items-center gap-4 bg-jeopardy-blue px-6 py-2 rounded-lg border border-white/20 shadow-inner">
              <span className="text-white/80 font-condensed uppercase text-sm tracking-wide">Score</span>
              <span className={`font-display text-2xl md:text-3xl ${gameState.score < 0 ? 'text-red-400' : 'text-white'}`}>
                ${gameState.score.toLocaleString()}
              </span>
            </div>
            <button 
              onClick={handleRestart}
              className="text-white/50 hover:text-white transition-colors"
              title="Restart Game"
            >
              <RotateCcw size={20} />
            </button>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        
        {/* INTRO SCREEN */}
        {gameState.currentScreen === 'INTRO' && (
          <div className="text-center max-w-2xl animate-in fade-in zoom-in duration-500">
            <div className="mb-8 relative inline-block">
              <div className="absolute inset-0 bg-jeopardy-blue blur-3xl opacity-50 rounded-full"></div>
              <h1 className="relative font-display text-5xl md:text-7xl lg:text-8xl text-white text-shadow-lg tracking-tight leading-none mb-2">
                JEOPARDY!
              </h1>
              <h2 className="relative font-condensed text-jeopardy-gold text-xl md:text-3xl uppercase tracking-[0.2em] border-t-2 border-b-2 border-jeopardy-gold py-2">
                Paralegal Edition
              </h2>
            </div>
            
            <p className="text-gray-300 text-lg md:text-xl mb-12 leading-relaxed max-w-lg mx-auto">
              Test your knowledge of Microsoft Word features tailored for the Philadelphia legal environment. 
              From basic formatting to Court of Common Pleas compliance.
            </p>

            <button
              onClick={handleStartGame}
              className="group relative inline-flex items-center gap-3 bg-jeopardy-blue text-white font-display text-2xl px-12 py-6 rounded-sm border-2 border-white hover:bg-white hover:text-jeopardy-blue transition-all duration-300 shadow-[0_0_20px_rgba(6,12,233,0.6)] hover:shadow-[0_0_40px_rgba(255,255,255,0.8)]"
            >
              <Play size={28} className="fill-current" />
              <span>START GAME</span>
            </button>
          </div>
        )}

        {/* GAME BOARD */}
        {gameState.currentScreen === 'BOARD' && (
          <GameBoard 
            categories={GAME_DATA} 
            answeredClueIds={gameState.answeredClueIds}
            onClueClick={handleClueClick}
          />
        )}

        {/* ACTIVE CLUE MODAL */}
        {gameState.currentScreen === 'CLUE' && gameState.activeClue && (
          <ClueModal 
            clue={gameState.activeClue}
            categoryTitle={gameState.activeCategoryTitle || ''}
            onResult={handleClueResult}
            onClose={() => setGameState(prev => ({ ...prev, currentScreen: 'BOARD' }))} // Fallback
          />
        )}

        {/* END SCREEN */}
        {gameState.currentScreen === 'END' && (
          <div className="text-center animate-in fade-in zoom-in duration-500 bg-jeopardy-blue/20 p-12 rounded-2xl border border-white/10 backdrop-blur-md">
            <Trophy size={80} className="text-jeopardy-gold mx-auto mb-6" />
            <h2 className="font-display text-4xl md:text-6xl text-white mb-4">Game Over</h2>
            <p className="font-condensed text-xl text-white/70 uppercase tracking-widest mb-8">Final Score</p>
            <div className={`font-display text-6xl md:text-8xl mb-12 ${gameState.score < 0 ? 'text-red-500' : 'text-jeopardy-gold'} text-shadow`}>
              ${gameState.score.toLocaleString()}
            </div>
            <button
              onClick={handleRestart}
              className="bg-white text-jeopardy-blue font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform uppercase tracking-wider"
            >
              Play Again
            </button>
          </div>
        )}

      </main>
      
      {/* Footer */}
      <footer className="p-4 text-center text-white/20 text-xs font-condensed uppercase tracking-widest">
        For Educational Purposes Only • Philadelphia Paralegal Studies
      </footer>
    </div>
  );
};

export default App;