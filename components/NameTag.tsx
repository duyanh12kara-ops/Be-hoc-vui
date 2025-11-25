
import React from 'react';
import { GameItem } from '../types';
import { VIETNAMESE_VOWELS } from '../constants';

interface NameTagProps {
  fruit: GameItem;
  isMatched: boolean;
}

const NameTag: React.FC<NameTagProps> = ({ fruit, isMatched }) => {
  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", fruit.id);
    e.dataTransfer.effectAllowed = "move";
  };

  if (isMatched) {
    return <div className="w-32 h-16 md:w-40 md:h-20"></div>; // Invisible spacer
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`
        cursor-grab active:cursor-grabbing 
        w-32 h-16 md:w-40 md:h-20
        bg-yellow-400 hover:bg-yellow-300 
        rounded-2xl shadow-[0_4px_0_rgb(180,83,9)] hover:shadow-[0_2px_0_rgb(180,83,9)] hover:translate-y-[2px] 
        flex flex-col items-center justify-center 
        transition-all select-none
        border-2 border-yellow-600
        p-1
      `}
    >
      {/* Tên Tiếng Việt - Tô đỏ nguyên âm */}
      <span className="pointer-events-none font-black text-lg md:text-xl leading-none mb-1 text-center">
        {fruit.nameVi.split('').map((char, index) => {
            const isVowel = VIETNAMESE_VOWELS.includes(char);
            return (
                <span 
                    key={index} 
                    className={isVowel ? "text-red-600" : "text-yellow-900"}
                >
                    {char}
                </span>
            );
        })}
      </span>

      {/* Tên Tiếng Anh */}
      <span className="pointer-events-none font-bold text-xs md:text-sm text-yellow-800/70 uppercase tracking-wider">
        {fruit.nameEn}
      </span>
    </div>
  );
};

export default NameTag;
