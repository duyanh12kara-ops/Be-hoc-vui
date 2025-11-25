import React, { useState, useEffect, useRef } from 'react';
import { GAME_DATA_FRUITS, GAME_DATA_COLORS, GAME_DATA_ANIMALS, GAME_DATA_JOBS, GAME_DATA_HOUSE, PRAISE_PHRASES, ENCOURAGE_PHRASES, VIETNAMESE_ALPHABET, VIETNAMESE_SENTENCES, VIETNAMESE_VOWELS, FUN_FACTS_DATA, VIETNAMESE_PHONETIC_MAP } from './constants';
import { GameItem, GameState, FeedbackType, GameMode } from './types';
import FruitCard from './components/FruitCard';
import NameTag from './components/NameTag';
import { playCorrectSound, playIncorrectSound, startBackgroundMusic, stopBackgroundMusic, setMasterVolume, playWinMusic, playClickSound, speakBilingual, speakVietnamese, speakEnglish, stopSpeaking, initAudio, loadSavedVolume } from './utils/audio';
import { generateCheerMessage, generateFunFact } from './services/geminiService';

// Level Configuration for Drag & Drop Games
const LEVELS = [
  { level: 1, count: 2, time: 60 },  // Rất Dễ - Làm quen
  { level: 2, count: 3, time: 70 },  // Dễ
  { level: 3, count: 4, time: 80 },  // Vừa
  { level: 4, count: 6, time: 100 }, // Khá
  { level: 5, count: 8, time: 120 }  // Thử thách
];

const ENGLISH_LEVELS_COUNT = 20;

const App: React.FC = () => {
  // Game Configuration & State
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [gameMode, setGameMode] = useState<GameMode>('FRUIT');
  
  // States for sub-menus
  const [englishCategory, setEnglishCategory] = useState<GameMode | null>(null);
  const [vietnameseMenu, setVietnameseMenu] = useState<'ALPHABET' | 'READING' | null>(null);

  const [currentLevel, setCurrentLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0); 
  
  // Data State
  const [allItems, setAllItems] = useState<GameItem[]>([]);
  const [currentItems, setCurrentItems] = useState<GameItem[]>([]);
  const [draggableItems, setDraggableItems] = useState<GameItem[]>([]); // Danh sách thẻ kéo cố định
  const [matchedItems, setMatchedItems] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<FeedbackType>(null);
  const [feedbackId, setFeedbackId] = useState<string | null>(null);
  
  // UI State
  const [cheerMessage, setCheerMessage] = useState<string>('');
  const [funFact, setFunFact] = useState<string>('');
  const [volume, setVolume] = useState(50);
  
  // Lives System
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const MAX_WRONG_ATTEMPTS = gameMode === 'ENGLISH' ? 2 : 3;

  // English Game Specifics
  const [targetItem, setTargetItem] = useState<GameItem | null>(null);
  const [distractors, setDistractors] = useState<GameItem[]>([]);
  const englishAudioRef = useRef<any>(null);

  // Vietnamese Game Specifics
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const alphabetAudioRef = useRef<any>(null);

  // Refs
  const timerRef = useRef<number | null>(null);
  const masterListRef = useRef<GameItem[]>([]); 

  // Initialize Volume
  useEffect(() => {
      const vol = loadSavedVolume();
      setVolume(Math.round(vol * 100));
  }, []);

  // Timer Logic
  useEffect(() => {
    if (gameState === GameState.PLAYING) {
      // Disable timer for Vietnamese Alphabet mode
      if (gameMode === 'VIETNAMESE' && vietnameseMenu === 'ALPHABET') return;

      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleGameOver();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, gameMode, vietnameseMenu]);

  const getGameTitle = () => {
      if (gameMode === 'FRUIT') return 'Vườn Trái Cây';
      if (gameMode === 'COLOR') return 'Thế Giới Màu Sắc';
      if (gameMode === 'ANIMAL') return 'Thế Giới Động Vật';
      if (gameMode === 'JOB') return 'Nghề Nghiệp Tương Lai';
      if (gameMode === 'HOUSE') return 'Vật Dụng Gia Đình';
      if (gameMode === 'ENGLISH') return 'Bé Giỏi Tiếng Anh';
      if (gameMode === 'VIETNAMESE') return 'Bé Học Tiếng Việt';
      return '';
  }
  
  const getGameIcon = () => {
      if (gameMode === 'FRUIT') return '🍎';
      if (gameMode === 'COLOR') return '🎨';
      if (gameMode === 'ANIMAL') return '🦁';
      if (gameMode === 'JOB') return '👨‍⚕️';
      if (gameMode === 'HOUSE') return '🏠';
      if (gameMode === 'ENGLISH') return '🇬🇧';
      if (gameMode === 'VIETNAMESE') return '🇻🇳';
      return '🎮';
  }

  // --- GAME FLOW CONTROL ---

  const selectGameMode = (mode: GameMode) => {
      playClickSound();
      setGameMode(mode);
      if (mode === 'ENGLISH') {
          setGameState(GameState.ENGLISH_MENU);
      } else if (mode === 'VIETNAMESE') {
          setGameState(GameState.VIETNAMESE_MENU);
      } else {
          loadGameData(mode);
          setGameState(GameState.START);
      }
  };

  const loadGameData = (mode: GameMode) => {
      let data: GameItem[] = [];
      if (mode === 'FRUIT') data = [...GAME_DATA_FRUITS];
      else if (mode === 'COLOR') data = [...GAME_DATA_COLORS];
      else if (mode === 'ANIMAL') data = [...GAME_DATA_ANIMALS];
      else if (mode === 'JOB') data = [...GAME_DATA_JOBS];
      else if (mode === 'HOUSE') data = [...GAME_DATA_HOUSE];
      
      masterListRef.current = data.sort(() => Math.random() - 0.5);
      setAllItems(data);
  };

  const startGame = async () => {
    playClickSound();
    initAudio();
    startBackgroundMusic();
    setCurrentLevel(1);
    setScore(0);
    setWrongAttempts(0);
    
    if (gameMode === 'ENGLISH') {
        startEnglishLevel(1);
    } else if (gameMode === 'VIETNAMESE') {
        // Handled in sub-menu selection
    } else {
        startLevel(1);
    }
  };

  // --- DRAG & DROP GAME LOGIC ---

  const startLevel = (level: number) => {
    setGameState(GameState.PLAYING);
    setMatchedItems([]);
    setFeedback(null);
    setCheerMessage('');
    setFunFact('');
    setWrongAttempts(0);

    const config = LEVELS[level - 1];
    setTimeLeft(config.time);
    setTotalTime(config.time);

    let startIndex = 0;
    for (let i = 0; i < level - 1; i++) {
        startIndex += LEVELS[i].count;
    }
    
    if (startIndex >= masterListRef.current.length) startIndex = 0;
    
    let levelItems = masterListRef.current.slice(startIndex, startIndex + config.count);
    
    if (levelItems.length < config.count) {
        const remaining = config.count - levelItems.length;
        levelItems = [...levelItems, ...masterListRef.current.slice(0, remaining)];
    }

    setCurrentItems(levelItems);
    // QUAN TRỌNG: Xáo trộn danh sách thẻ kéo 1 lần duy nhất ở đây.
    // Việc này đảm bảo thẻ không bị nhảy lung tung mỗi khi Timer cập nhật UI.
    setDraggableItems([...levelItems].sort(() => Math.random() - 0.5));
  };

  // Fixed Drop Handler
  const handleCardDrop = async (droppedItemId: string, targetCardId: string) => {
      if (matchedItems.includes(targetCardId)) return;
      
      const isCorrect = droppedItemId === targetCardId;
      setFeedbackId(targetCardId);

      if (isCorrect) {
          // 1. Cập nhật UI ngay lập tức
          setFeedback('correct');
          playCorrectSound();
          
          const newMatchedItems = [...matchedItems, targetCardId];
          setMatchedItems(prev => [...prev, targetCardId]);
          
          setFeedback(null);
          setFeedbackId(null);
          
          // 2. Tính toán hoàn thành dựa trên biến cục bộ (chính xác hơn chờ state)
          const isLevelComplete = newMatchedItems.length === currentItems.length;

          const item = currentItems.find(i => i.id === targetCardId);
          if (item) {
              generateCheerMessage(item.nameVi).then(msg => setCheerMessage(msg));
              await speakBilingual(item.nameVi, item.nameEn);
          }

          // 3. Kích hoạt qua màn
          if (isLevelComplete) {
               handleLevelComplete();
          }
      } else {
          setFeedback('incorrect');
          playIncorrectSound();
          
          setWrongAttempts(prev => {
              const newVal = prev + 1;
              if (newVal >= MAX_WRONG_ATTEMPTS) {
                   setTimeout(handleGameOver, 500);
              }
              return newVal;
          });

          const msg = ENCOURAGE_PHRASES[Math.floor(Math.random() * ENCOURAGE_PHRASES.length)];
          setCheerMessage(msg);
          speakVietnamese(msg);
          setTimeout(() => {
              setFeedback(null);
              setFeedbackId(null);
          }, 1000);
      }
  };

  const handleLevelComplete = async () => {
      stopBackgroundMusic();
      
      // Sử dụng Promise.race để đảm bảo game KHÔNG BAO GIỜ bị treo
      // Nếu việc đọc âm thanh mất quá 4 giây (do lỗi mạng), game sẽ tự động hiện bảng hoàn thành.
      const audioSequence = async () => {
          await new Promise(r => setTimeout(r, 200));
          playWinMusic();
          const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)];
          setCheerMessage(praise);
          await speakVietnamese(praise);
      };

      await Promise.race([
          audioSequence(),
          new Promise(resolve => setTimeout(resolve, 4000)) // Timeout an toàn 4 giây
      ]);

      const fact = await generateFunFact(gameMode);
      setFunFact(fact);
      setGameState(GameState.LEVEL_COMPLETE);
  };

  const nextLevel = () => {
    if (gameMode === 'ENGLISH') {
        const next = currentLevel + 1;
        if (next > ENGLISH_LEVELS_COUNT) {
             setGameState(GameState.GAME_COMPLETE);
        } else {
             startEnglishLevel(next);
        }
    } else if (gameMode === 'VIETNAMESE') {
         if (currentSentenceIndex < VIETNAMESE_SENTENCES.length - 1) {
             setCurrentSentenceIndex(prev => prev + 1);
             setTimeLeft(30); 
             setTotalTime(30);
         } else {
             setGameState(GameState.GAME_COMPLETE);
         }
    } else {
        const next = currentLevel + 1;
        if (next > 5) {
            setGameState(GameState.GAME_COMPLETE);
        } else {
            setCurrentLevel(next);
            startLevel(next);
            startBackgroundMusic();
        }
    }
  };

  const handleGameOver = () => {
      setGameState(GameState.GAMEOVER);
      speakVietnamese("Ôi, hết giờ mất rồi. Bé đừng buồn nhé, thử lại nào!");
      stopBackgroundMusic();
  };

  const resetGame = () => {
      setGameState(GameState.MENU);
      stopBackgroundMusic();
      if (englishAudioRef.current) clearInterval(englishAudioRef.current);
      if (alphabetAudioRef.current) clearInterval(alphabetAudioRef.current);
  };

  // --- ENGLISH GAME LOGIC ---

  const startEnglishLevel = (level: number) => {
      setGameState(GameState.PLAYING);
      setCurrentLevel(level);
      setWrongAttempts(0);
      setFeedback(null);
      setFeedbackId(null);
      setTimeLeft(20); 
      setTotalTime(20);

      let pool: GameItem[] = [];
      if (englishCategory === 'FRUIT') pool = [...GAME_DATA_FRUITS];
      else if (englishCategory === 'COLOR') pool = [...GAME_DATA_COLORS];
      else if (englishCategory === 'ANIMAL') pool = [...GAME_DATA_ANIMALS];
      else if (englishCategory === 'JOB') pool = [...GAME_DATA_JOBS];
      else if (englishCategory === 'HOUSE') pool = [...GAME_DATA_HOUSE];
      else {
          pool = [...GAME_DATA_FRUITS, ...GAME_DATA_COLORS, ...GAME_DATA_ANIMALS];
      }
      
      const target = pool[Math.floor(Math.random() * pool.length)];
      setTargetItem(target);

      const others = pool.filter(i => i.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 4);
      setDistractors([...others, target].sort(() => Math.random() - 0.5));

      scheduleEnglishReading(target.nameEn);
  };

  const scheduleEnglishReading = (text: string) => {
      if (englishAudioRef.current) clearInterval(englishAudioRef.current);
      
      let count = 0;
      const read = () => {
          if (count >= 3) {
              if (englishAudioRef.current) clearInterval(englishAudioRef.current);
              return;
          }
          speakEnglish(text);
          count++;
      };

      read(); 
      englishAudioRef.current = setInterval(read, 3000); 
  };

  const handleEnglishChoice = async (item: GameItem) => {
      if (gameState !== GameState.PLAYING) return;

      if (item.id === targetItem?.id) {
          if (englishAudioRef.current) clearInterval(englishAudioRef.current);
          stopSpeaking(); 
          playCorrectSound();
          setFeedback('correct');
          setFeedbackId(item.id);
          
          speakVietnamese("Chính xác! Bé giỏi lắm.");
          
          setTimeout(() => {
              nextLevel();
          }, 1500);

      } else {
          playIncorrectSound();
          setFeedback('incorrect');
          setFeedbackId(item.id);
          setWrongAttempts(prev => {
               const newVal = prev + 1;
               if (newVal >= 2) { 
                   handleGameOver();
               }
               return newVal;
          });
          speakVietnamese("Sai rồi, bé chọn lại nhé.");
      }
  };

  // --- VIETNAMESE GAME LOGIC ---
  const startVietnameseGame = (subMode: 'ALPHABET' | 'READING') => {
      setVietnameseMenu(subMode);
      setGameState(GameState.PLAYING);
      setGameMode('VIETNAMESE');
      initAudio();
      
      if (subMode === 'READING') {
          setCurrentSentenceIndex(0);
          setTimeLeft(30);
          setTotalTime(30);
      } else {
          setTimeLeft(999);
      }
  };

  const handleAlphabetClick = (char: string) => {
      if (alphabetAudioRef.current) clearInterval(alphabetAudioRef.current);
      stopSpeaking();
      
      playClickSound();
      
      const phonetic = VIETNAMESE_PHONETIC_MAP[char.toLowerCase()] || char;
      const textToRead = `${phonetic}. ${phonetic}. ${phonetic}`;
      speakVietnamese(textToRead);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseInt(e.target.value);
      setVolume(val);
      setMasterVolume(val / 100);
  };

  const renderHearts = () => {
      const hearts = [];
      const lives = MAX_WRONG_ATTEMPTS - wrongAttempts;
      for (let i = 0; i < MAX_WRONG_ATTEMPTS; i++) {
          hearts.push(
              <span key={i} className={`text-2xl md:text-3xl transition-all ${i < lives ? 'text-red-500 animate-pulse' : 'text-gray-300'}`}>
                  ❤
              </span>
          );
      }
      return <div className="flex space-x-1">{hearts}</div>;
  };

  // --- VIEWS ---

  if (gameState === GameState.MENU) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-yellow-50 overflow-y-auto">
              <h1 className="text-4xl md:text-6xl font-black text-amber-500 mb-8 text-center drop-shadow-md animate-bounce-short">
                  Bé Vui Học
              </h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
                  {/* Cụm Game Khám Phá */}
                  <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center">
                    <h2 className="text-xl font-bold text-gray-500 uppercase tracking-widest mb-4">Khám Phá Thế Giới</h2>
                  </div>

                  <button onClick={() => selectGameMode('FRUIT')} className="bg-white rounded-3xl p-6 shadow-xl hover:scale-105 transition-all border-b-8 border-red-200 flex flex-col items-center group">
                      <span className="text-6xl mb-4 group-hover:rotate-12 transition-transform">🍎</span>
                      <span className="text-2xl font-bold text-red-500">Vườn Trái Cây</span>
                  </button>
                  
                  <button onClick={() => selectGameMode('ANIMAL')} className="bg-white rounded-3xl p-6 shadow-xl hover:scale-105 transition-all border-b-8 border-orange-200 flex flex-col items-center group">
                      <span className="text-6xl mb-4 group-hover:-rotate-12 transition-transform">🦁</span>
                      <span className="text-2xl font-bold text-orange-500">Động Vật</span>
                  </button>

                  <button onClick={() => selectGameMode('COLOR')} className="bg-white rounded-3xl p-6 shadow-xl hover:scale-105 transition-all border-b-8 border-blue-200 flex flex-col items-center group">
                      <span className="text-6xl mb-4 group-hover:scale-110 transition-transform">🎨</span>
                      <span className="text-2xl font-bold text-blue-500">Màu Sắc</span>
                  </button>

                  <button onClick={() => selectGameMode('JOB')} className="bg-white rounded-3xl p-6 shadow-xl hover:scale-105 transition-all border-b-8 border-purple-200 flex flex-col items-center group">
                      <span className="text-6xl mb-4 group-hover:translate-y-[-5px] transition-transform">👨‍⚕️</span>
                      <span className="text-2xl font-bold text-purple-500">Nghề Nghiệp</span>
                  </button>

                  <button onClick={() => selectGameMode('HOUSE')} className="bg-white rounded-3xl p-6 shadow-xl hover:scale-105 transition-all border-b-8 border-green-200 flex flex-col items-center group">
                      <span className="text-6xl mb-4 group-hover:rotate-6 transition-transform">🏠</span>
                      <span className="text-2xl font-bold text-green-500">Đồ Gia Dụng</span>
                  </button>

                  {/* Cụm Game Ngôn Ngữ */}
                  <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center mt-6">
                    <h2 className="text-xl font-bold text-gray-500 uppercase tracking-widest mb-4">Bé Học Ngôn Ngữ</h2>
                  </div>

                  <button onClick={() => selectGameMode('ENGLISH')} className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-6 shadow-xl hover:scale-105 transition-all border-b-8 border-indigo-800 flex flex-col items-center group text-white">
                      <span className="text-6xl mb-4 group-hover:animate-wiggle font-black tracking-tighter" style={{ textShadow: '2px 2px 0 #000' }}>
                        <span className="text-red-400">E</span>
                        <span className="text-orange-400">n</span>
                        <span className="text-yellow-400">g</span>
                        <span className="text-green-400">l</span>
                        <span className="text-blue-300">i</span>
                        <span className="text-indigo-300">s</span>
                        <span className="text-purple-300">h</span>
                      </span>
                      <span className="text-2xl font-bold">Bé Giỏi Tiếng Anh</span>
                  </button>

                  <button onClick={() => selectGameMode('VIETNAMESE')} className="bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl p-6 shadow-xl hover:scale-105 transition-all border-b-8 border-red-800 flex flex-col items-center group text-white">
                      <span className="text-6xl mb-4 flex items-center gap-2 group-hover:scale-110 transition-transform">
                          👶📖
                      </span>
                      <span className="text-2xl font-bold">Bé Học Tiếng Việt</span>
                  </button>

              </div>
          </div>
      );
  }

  if (gameState === GameState.ENGLISH_MENU) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-blue-50">
               <h2 className="text-3xl font-bold text-blue-600 mb-8">Chọn Chủ Đề Tiếng Anh</h2>
               <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
                   {['FRUIT', 'ANIMAL', 'COLOR', 'JOB', 'HOUSE'].map(mode => (
                       <button 
                         key={mode}
                         onClick={() => { setEnglishCategory(mode as GameMode); loadGameData('ENGLISH'); setGameState(GameState.START); }}
                         className="bg-white p-6 rounded-2xl shadow-lg font-bold text-gray-700 hover:bg-blue-100 transition-colors"
                       >
                           {mode === 'FRUIT' && '🍎 Trái Cây'}
                           {mode === 'ANIMAL' && '🦁 Động Vật'}
                           {mode === 'COLOR' && '🎨 Màu Sắc'}
                           {mode === 'JOB' && '👨‍⚕️ Nghề Nghiệp'}
                           {mode === 'HOUSE' && '🏠 Đồ Vật'}
                       </button>
                   ))}
                   <button 
                     onClick={() => { setEnglishCategory(null); loadGameData('ENGLISH'); setGameState(GameState.START); }}
                     className="col-span-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-2xl shadow-lg font-bold hover:opacity-90 transition-opacity"
                   >
                       🌟 Tổng Hợp (Tất cả)
                   </button>
               </div>
               <button onClick={() => setGameState(GameState.MENU)} className="mt-8 text-gray-500 underline">Quay lại</button>
          </div>
      );
  }

  if (gameState === GameState.VIETNAMESE_MENU) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-pink-50">
             <h2 className="text-3xl font-bold text-pink-600 mb-8">Bé Học Tiếng Việt</h2>
             <div className="flex flex-col gap-6 w-full max-w-md">
                 <button 
                   onClick={() => startVietnameseGame('ALPHABET')}
                   className="bg-white p-8 rounded-3xl shadow-xl border-l-8 border-green-400 flex items-center gap-4 hover:translate-x-2 transition-transform"
                 >
                     <span className="text-5xl">🅰️</span>
                     <div className="text-left">
                        <div className="text-2xl font-bold text-gray-800">Bảng Chữ Cái</div>
                        <div className="text-gray-500">Bé tập đánh vần A, Ă, Â...</div>
                     </div>
                 </button>

                 <button 
                   onClick={() => startVietnameseGame('READING')}
                   className="bg-white p-8 rounded-3xl shadow-xl border-l-8 border-yellow-400 flex items-center gap-4 hover:translate-x-2 transition-transform"
                 >
                     <span className="text-5xl">📖</span>
                     <div className="text-left">
                        <div className="text-2xl font-bold text-gray-800">Bé Tập Đọc</div>
                        <div className="text-gray-500">Ca dao, tục ngữ hay</div>
                     </div>
                 </button>
             </div>
             <button onClick={() => setGameState(GameState.MENU)} className="mt-8 text-gray-500 underline">Quay lại</button>
        </div>
    );
  }

  if (gameState === GameState.START) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-yellow-50 text-center animate-fade-in">
        <div className="text-8xl mb-6 animate-bounce">{getGameIcon()}</div>
        <h1 className="text-4xl md:text-5xl font-black text-amber-600 mb-4">{getGameTitle()}</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-md">
            {gameMode === 'ENGLISH' 
                ? "Bé hãy nghe từ Tiếng Anh và chọn hình đúng nhé!" 
                : (gameMode === 'VIETNAMESE' ? "Bé hãy cùng học Tiếng Việt nhé!" : "Bé hãy kéo tên vào đúng hình để học từ vựng nhé!")}
        </p>
        <button
          onClick={startGame}
          className="px-12 py-4 bg-green-500 hover:bg-green-600 text-white rounded-full text-2xl font-bold shadow-[0_6px_0_rgb(21,128,61)] hover:shadow-[0_3px_0_rgb(21,128,61)] hover:translate-y-[3px] transition-all"
        >
          Bắt Đầu Ngay
        </button>
        <button onClick={() => setGameState(GameState.MENU)} className="mt-6 text-gray-400 underline">Chọn game khác</button>
      </div>
    );
  }

  if (gameState === GameState.LEVEL_COMPLETE || gameState === GameState.GAME_COMPLETE || gameState === GameState.GAMEOVER) {
    const isGameOver = gameState === GameState.GAMEOVER;
    const isGameComplete = gameState === GameState.GAME_COMPLETE;
    
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl p-8 max-w-lg w-full text-center shadow-2xl border-4 border-yellow-200 relative overflow-hidden">
          {/* Confetti Effect handled by simple CSS or just static visual */}
          
          <div className="mb-6">
             {isGameOver ? (
                 <div className="text-8xl animate-wiggle">⏰</div>
             ) : (
                 <div className="text-8xl animate-bounce-short">⭐</div>
             )}
          </div>

          <h2 className={`text-3xl md:text-4xl font-black mb-2 ${isGameOver ? 'text-red-500' : 'text-green-500'}`}>
            {isGameOver ? 'Hết Giờ Rồi!' : (isGameComplete ? 'Chúc Mừng Bé!' : 'Hoàn Thành!')}
          </h2>
          
          <p className="text-gray-600 text-lg mb-6">
            {isGameOver ? 'Không sao đâu, bé hãy thử lại nhé.' : (isGameComplete ? 'Bé đã hoàn thành xuất sắc tất cả các màn chơi!' : 'Bé giỏi quá!')}
          </p>

          {/* Fun Fact Sticky Note */}
          {!isGameOver && funFact && (
              <div className="bg-yellow-100 rotate-2 p-4 mb-6 rounded-xl shadow-md border border-yellow-300 text-left relative transform hover:rotate-0 transition-transform duration-300">
                  <div className="absolute -top-3 -left-2 text-3xl">💡</div>
                  <h3 className="font-bold text-yellow-800 ml-6 uppercase text-sm">Bé có biết?</h3>
                  <p className="text-yellow-900 mt-1 font-medium">{funFact}</p>
              </div>
          )}

          <div className="flex gap-4 justify-center">
             {isGameOver || isGameComplete ? (
                 <button
                    onClick={resetGame}
                    className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-bold transition-colors"
                 >
                    Về Menu
                 </button>
             ) : null}
             
             <button
                onClick={isGameOver || isGameComplete ? startGame : nextLevel}
                className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-bold shadow-lg transition-colors"
             >
                {isGameOver || isGameComplete ? 'Chơi Lại' : 'Tiếp Tục'}
             </button>
          </div>
        </div>
      </div>
    );
  }

  // --- PLAYING VIEW ---
  return (
    <div className="min-h-screen bg-yellow-50 flex flex-col font-nunito overflow-hidden">
      {/* HEADER */}
      <header className="bg-white shadow-sm p-3 px-4 flex justify-between items-center z-30">
        <div className="flex items-center gap-2 md:gap-4">
             <button onClick={() => setGameState(GameState.MENU)} className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 text-xl">🏠</button>
             <div className="flex flex-col">
                <span className="text-xs text-gray-500 font-bold uppercase">{getGameTitle()}</span>
                {gameMode !== 'VIETNAMESE' && (
                    <span className="font-black text-amber-500 text-lg">Cấp độ {currentLevel}</span>
                )}
             </div>
        </div>

        {/* Status Bar: Time & Lives */}
        <div className="flex items-center gap-4 md:gap-8">
            {/* Volume Slider */}
            <div className="hidden md:flex items-center gap-2 bg-yellow-100 px-3 py-1 rounded-full">
                <span className="text-xs">🔊</span>
                <input 
                    type="range" min="0" max="100" value={volume} onChange={handleVolumeChange} 
                    className="w-20 accent-amber-500 h-2 bg-yellow-200 rounded-lg appearance-none cursor-pointer"
                />
            </div>

            {/* Lives */}
            {(gameMode !== 'VIETNAMESE') && renderHearts()}

            {/* Visual Timer Bar (Only for games with timer) */}
            {(gameMode !== 'VIETNAMESE' || vietnameseMenu === 'READING') && (
                <div className="flex items-center gap-2">
                    <span className="text-xl animate-bounce">⏱</span>
                    <div className="w-24 md:w-40 h-4 md:h-6 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-inner relative">
                        <div 
                            className={`h-full transition-all duration-1000 ease-linear ${
                                (timeLeft / totalTime) < 0.2 ? 'bg-red-500' : 
                                (timeLeft / totalTime) < 0.5 ? 'bg-yellow-400' : 
                                'bg-green-500'
                            }`}
                            style={{ width: `${totalTime > 0 ? (timeLeft / totalTime) * 100 : 0}%` }}
                        />
                    </div>
                </div>
            )}
        </div>
      </header>
      
      {/* Cheer Bubble */}
      {cheerMessage && (
          <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-40 w-full max-w-md px-4">
               <div className="bg-white border-4 border-amber-400 rounded-full px-6 py-3 shadow-xl text-center animate-bounce-short relative">
                   <span className="text-amber-600 font-black text-lg md:text-xl">{cheerMessage}</span>
                   <div className="absolute -bottom-2 left-1/2 w-4 h-4 bg-white border-r-4 border-b-4 border-amber-400 transform rotate-45"></div>
               </div>
          </div>
      )}

      {/* GAME CONTENT AREA */}
      <main className="flex-1 relative p-4 flex flex-col items-center justify-center max-w-6xl mx-auto w-full">
        
        {/* DRAG & DROP MODES */}
        {['FRUIT', 'COLOR', 'ANIMAL', 'JOB', 'HOUSE'].includes(gameMode) && (
            <>
                <div className={`grid gap-4 md:gap-8 w-full ${currentItems.length <= 4 ? 'grid-cols-2 max-w-2xl' : 'grid-cols-3 max-w-4xl'}`}>
                {currentItems.map((item) => (
                    <FruitCard
                    key={item.id}
                    fruit={item}
                    isMatched={matchedItems.includes(item.id)}
                    onDrop={(draggedId) => handleCardDrop(draggedId, item.id)}
                    feedback={feedback}
                    feedbackId={feedbackId}
                    />
                ))}
                </div>

                {/* Draggable Items Area */}
                <div className="mt-auto pt-8 pb-4 w-full">
                    <div className="flex flex-wrap gap-3 justify-center items-center min-h-[5rem] p-4 bg-white/50 rounded-3xl border-2 border-dashed border-amber-200">
                        {draggableItems
                        .filter(item => !matchedItems.includes(item.id))
                        .map((item) => (
                            <NameTag key={item.id} fruit={item} isMatched={false} />
                        ))}
                        {matchedItems.length === currentItems.length && (
                            <div className="text-green-500 font-bold text-xl animate-bounce">
                                Xuất sắc!
                            </div>
                        )}
                    </div>
                </div>
            </>
        )}

        {/* ENGLISH GAME MODE */}
        {gameMode === 'ENGLISH' && (
            <div className="w-full flex flex-col items-center h-full justify-center">
                <button 
                  onClick={() => scheduleEnglishReading(targetItem?.nameEn || '')}
                  className="mb-8 bg-blue-100 hover:bg-blue-200 text-blue-600 p-6 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-90"
                >
                    <span className="text-5xl">🔊</span>
                </button>
                <div className="text-center text-gray-500 mb-8 font-bold animate-pulse">Bé hãy nghe và chọn hình đúng nhé!</div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                    {distractors.map(item => (
                        <div 
                          key={item.id}
                          onClick={() => handleEnglishChoice(item)}
                          className={`
                            cursor-pointer rounded-2xl overflow-hidden border-4 shadow-md bg-white aspect-square relative
                            transition-all hover:scale-105
                            ${feedbackId === item.id && feedback === 'correct' ? 'border-green-500 ring-4 ring-green-200' : ''}
                            ${feedbackId === item.id && feedback === 'incorrect' ? 'border-red-500 opacity-50' : 'border-white hover:border-blue-300'}
                          `}
                        >
                            <img src={item.imageUrl} alt="option" className="w-full h-full object-contain p-2" />
                            {feedbackId === item.id && feedback === 'correct' && (
                                <div className="absolute inset-0 flex items-center justify-center bg-green-500/20">
                                    <span className="text-4xl">✅</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* VIETNAMESE GAME MODE */}
        {gameMode === 'VIETNAMESE' && vietnameseMenu === 'ALPHABET' && (
            <div className="w-full h-full overflow-y-auto">
                <div className="grid grid-cols-4 md:grid-cols-6 gap-3 pb-20">
                    {VIETNAMESE_ALPHABET.map(char => (
                        <button
                          key={char}
                          onClick={() => handleAlphabetClick(char)}
                          className="aspect-square bg-white rounded-2xl shadow-md border-b-4 border-pink-200 flex items-center justify-center text-4xl md:text-5xl font-black text-pink-500 hover:bg-pink-50 hover:scale-110 transition-all active:translate-y-1 active:shadow-none uppercase"
                        >
                            {char}
                        </button>
                    ))}
                </div>
            </div>
        )}

        {gameMode === 'VIETNAMESE' && vietnameseMenu === 'READING' && (
             <div className="w-full flex flex-col items-center justify-center h-full">
                 <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-yellow-300 max-w-3xl w-full text-center relative">
                     {/* Decorative pins */}
                     <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-red-400/20 rounded-full blur-sm"></div>
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl">📌</div>

                     <p className="text-3xl md:text-5xl font-nunito font-bold leading-relaxed text-gray-800">
                         {VIETNAMESE_SENTENCES[currentSentenceIndex].split(' ').map((word, wIdx) => (
                             <span key={wIdx} className="inline-block mr-3">
                                 {word.split('').map((char, cIdx) => (
                                     <span key={cIdx} className={VIETNAMESE_VOWELS.includes(char) ? 'text-red-600' : ''}>
                                         {char}
                                     </span>
                                 ))}
                             </span>
                         ))}
                     </p>
                 </div>
                 
                 <div className="mt-12">
                     <button 
                       onClick={nextLevel}
                       className="bg-red-500 hover:bg-red-600 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg animate-bounce"
                     >
                        Câu Tiếp Theo ➜
                     </button>
                 </div>
             </div>
        )}

      </main>
    </div>
  );
};

export default App;