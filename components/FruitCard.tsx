
import React, { useState } from 'react';
import { GameItem, FeedbackType } from '../types';

interface FruitCardProps {
  fruit: GameItem;
  isMatched: boolean;
  onDrop: (itemId: string) => void;
  feedback: FeedbackType;
  feedbackId: string | null;
}

const FruitCard: React.FC<FruitCardProps> = ({ fruit, isMatched, onDrop, feedback, feedbackId }) => {
  const [imgError, setImgError] = useState(false);
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const draggedId = e.dataTransfer.getData("text/plain");
    onDrop(draggedId);
  };

  let borderColor = "border-white";
  let bgColor = "bg-white";
  let animationClass = "";

  if (isMatched) {
    borderColor = "border-green-500";
    bgColor = "bg-green-50";
    animationClass = "animate-bounce-short"; // Custom short bounce
  } else if (feedbackId === fruit.id && feedback === 'incorrect') {
    borderColor = "border-red-500";
    bgColor = "bg-red-50";
    animationClass = "wiggle";
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`relative w-full aspect-square rounded-3xl shadow-lg border-4 ${borderColor} ${bgColor} ${animationClass} overflow-hidden transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center p-1`}
    >
      {/* Image Container */}
      <div className={`w-full h-full flex items-center justify-center overflow-hidden rounded-2xl bg-white relative transition-all duration-500 ${isMatched ? 'scale-90 mb-4' : ''}`}>
          {!imgError ? (
            <img 
              src={fruit.imageUrl} 
              alt={fruit.nameVi} 
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-contain p-2 drop-shadow-sm ${fruit.id === 'white' ? 'bg-gray-100' : ''}`}
              draggable={false}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-gray-400 w-full h-full bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 p-2 text-center">
                <span className="text-2xl mb-1">❓</span>
                <span className="text-sm font-bold text-gray-600">{fruit.nameVi}</span>
            </div>
          )}
      </div>
      
      {/* Correct Label (Song ngữ) */}
      {isMatched && (
        <div className="absolute bottom-0 left-0 right-0 bg-green-500 py-1 md:py-2 flex flex-col items-center justify-center animate-slide-up shadow-md z-20">
            <span className="text-white font-black text-sm md:text-base leading-tight">
                {fruit.nameVi}
            </span>
            <span className="text-green-100 font-bold text-[10px] md:text-xs uppercase tracking-wide">
                {fruit.nameEn}
            </span>
            <div className="absolute -top-3 right-2 bg-white rounded-full p-1 shadow-sm border-2 border-green-500">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
            </div>
        </div>
      )}

      {/* Incorrect Indicator */}
      {feedbackId === fruit.id && feedback === 'incorrect' && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none bg-red-500/10">
               <div className="bg-white rounded-full p-2 shadow-xl animate-ping-once">
                    <span className="text-4xl md:text-5xl">❌</span>
               </div>
          </div>
      )}

      {/* Drag Placeholder */}
      {!isMatched && (
        <div className="absolute bottom-3 bg-amber-100/90 backdrop-blur-sm px-3 py-1 rounded-full text-amber-600 text-[10px] md:text-xs font-bold shadow-sm border border-amber-200 whitespace-nowrap z-20 pointer-events-none opacity-80">
          Kéo tên vào đây
        </div>
      )}
    </div>
  );
};

export default FruitCard;
