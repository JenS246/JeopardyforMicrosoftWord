import React from 'react';
import { Category } from '../types';

interface GameBoardProps {
  categories: Category[];
  answeredClueIds: string[];
  onClueClick: (categoryId: string, clueId: string) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ categories, answeredClueIds, onClueClick }) => {
  return (
    <div className="w-full max-w-7xl mx-auto p-2 md:p-4 bg-black border-4 border-black">
      <div className="grid grid-cols-6 gap-1 md:gap-2 h-full">
        {/* Headers */}
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className="bg-jeopardy-blue text-white flex items-center justify-center text-center p-2 md:p-4 min-h-[80px] md:min-h-[100px] border-b-4 border-black card-shadow"
          >
            <span className="font-condensed font-bold uppercase text-[10px] md:text-sm lg:text-lg leading-tight tracking-wider text-shadow">
              {cat.title}
            </span>
          </div>
        ))}

        {/* Rows of clues. Transpose the data: Row 1 is the first clue of every category. */}
        {[0, 1, 2, 3, 4].map((rowIndex) => (
          <React.Fragment key={`row-${rowIndex}`}>
            {categories.map((cat) => {
              const clue = cat.clues[rowIndex];
              const isAnswered = answeredClueIds.includes(clue.id);

              return (
                <div key={clue.id} className="relative aspect-[4/3] md:aspect-[3/2]">
                  {isAnswered ? (
                    <div className="w-full h-full bg-jeopardy-blue/40" />
                  ) : (
                    <button
                      onClick={() => onClueClick(cat.id, clue.id)}
                      className="w-full h-full bg-jeopardy-blue flex items-center justify-center text-jeopardy-gold font-display font-bold text-xl md:text-3xl lg:text-5xl shadow-inner hover:bg-blue-800 transition-colors duration-200 card-shadow group"
                    >
                      <span className="text-shadow group-hover:scale-110 transition-transform duration-200">
                        ${clue.value}
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};