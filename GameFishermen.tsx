import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Compass, Info, Heart, Award, RefreshCw } from 'lucide-react';

interface GameFishermenProps {
  onBackToMenu: () => void;
}

interface Fish {
  id: number;
  word: string;
  tense: 'Indefinido' | 'Imperfecto' | 'Perfecto';
  x: number; // percentage left
  y: number; // percentage top
  speed: number;
  direction: 'left' | 'right';
  scale: number;
  color: string;
}

const WORDS_POOL = [
  // Imperfecto
  { word: "hablaba", tense: "Imperfecto", color: "from-cyan-400 to-sky-500" },
  { word: "vivían", tense: "Imperfecto", color: "from-cyan-400 to-sky-500" },
  { word: "éramos", tense: "Imperfecto", color: "from-cyan-400 to-sky-500" },
  { word: "comías", tense: "Imperfecto", color: "from-cyan-400 to-sky-500" },
  { word: "iba", tense: "Imperfecto", color: "from-cyan-400 to-sky-500" },
  { word: "quería", tense: "Imperfecto", color: "from-cyan-400 to-sky-500" },
  
  // Indefinido
  { word: "habló", tense: "Indefinido", color: "from-orange-400 to-amber-500" },
  { word: "vivieron", tense: "Indefinido", color: "from-orange-400 to-amber-500" },
  { word: "fuimos", tense: "Indefinido", color: "from-orange-400 to-amber-500" },
  { word: "comiste", tense: "Indefinido", color: "from-orange-400 to-amber-500" },
  { word: "fui", tense: "Indefinido", color: "from-orange-400 to-amber-500" },
  { word: "escribió", tense: "Indefinido", color: "from-orange-400 to-amber-500" },

  // Perfecto
  { word: "he hablado", tense: "Perfecto", color: "from-violet-400 to-purple-500" },
  { word: "han comido", tense: "Perfecto", color: "from-violet-400 to-purple-500" },
  { word: "hemos ido", tense: "Perfecto", color: "from-violet-400 to-purple-500" },
  { word: "has escrito", tense: "Perfecto", color: "from-violet-400 to-purple-500" },
  { word: "ha visto", tense: "Perfecto", color: "from-violet-400 to-purple-500" },
];

export function GameFishermen({ onBackToMenu }: GameFishermenProps) {
  const [targetTense, setTargetTense] = useState<'Indefinido' | 'Imperfecto' | 'Perfecto'>('Imperfecto');
  const [fishes, setFishes] = useState<Fish[]>([]);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [timeLeft, setTimeLeft] = useState(100); // 100 seconds matching game
  const [activeFlasher, setActiveFlasher] = useState<string | null>(null);

  // Initialize and move fishes
  useEffect(() => {
    generateInitialFishes();
  }, []);

  // Timer loop
  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const nextVal = prev - 1;
        if (nextVal > 0 && nextVal % 10 === 0) {
          changeTargetTense();
        }
        return nextVal;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Spawn and position loop
  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      moveFishes();
    }, 100);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const generateInitialFishes = () => {
    const fresh: Fish[] = [];
    for (let i = 0; i < 7; i++) {
      const p = WORDS_POOL[Math.floor(Math.random() * WORDS_POOL.length)];
      fresh.push({
        id: i,
        word: p.word,
        tense: p.tense as any,
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 20,
        speed: Math.random() * 4 + 2,
        direction: Math.random() > 0.5 ? 'left' : 'right',
        scale: Math.random() * 0.1 + 0.9,
        color: p.color
      });
    }
    setFishes(fresh);
  };

  const moveFishes = () => {
    setFishes(prev => 
      prev.map(fish => {
        const step = fish.speed * 0.12;
        let newX = fish.direction === 'right' ? fish.x + step : fish.x - step;
        let newDirection = fish.direction;

        // Bounce borders
        if (newX > 88) {
          newX = 88;
          newDirection = 'left';
        } else if (newX < 2) {
          newX = 2;
          newDirection = 'right';
        }

        return { ...fish, x: newX, direction: newDirection };
      })
    );
  };

  const changeTargetTense = () => {
    setTargetTense(prev => {
      const tenses: ('Indefinido' | 'Imperfecto' | 'Perfecto')[] = ['Indefinido', 'Imperfecto', 'Perfecto'];
      const filtered = tenses.filter(t => t !== prev);
      return filtered[Math.floor(Math.random() * filtered.length)];
    });
  };

  const handleCatch = (fishId: number, player: 'p1' | 'p2') => {
    if (timeLeft <= 0) return;
    const targetFish = fishes.find(f => f.id === fishId);
    if (!targetFish) return;

    const isMatch = targetFish.tense === targetTense;
    
    if (isMatch) {
      setActiveFlasher(`${player === 'p1' ? '👦🏻 ԳՈՌ' : '👧🏻 ԳԱՅԱՆԵ'}֊ն ճիշտ բռնեց! +10`);
      if (player === 'p1') {
        setP1Score(prev => prev + 10);
      } else {
        setP2Score(prev => prev + 10);
      }
    } else {
      setActiveFlasher(`${player === 'p1' ? '👦🏻 ԳՈՌ' : '👧🏻 ԳԱՅԱՆԵ'}֊ն սխալ ձուկ բռնեց: -5`);
      if (player === 'p1') {
        setP1Score(prev => Math.max(0, prev - 5));
      } else {
        setP2Score(prev => Math.max(0, prev - 5));
      }
    }

    // Replace fish
    setFishes(prev => 
      prev.map(f => {
        if (f.id === fishId) {
          const randWord = WORDS_POOL[Math.floor(Math.random() * WORDS_POOL.length)];
          return {
            ...f,
            word: randWord.word,
            tense: randWord.tense as any,
            x: Math.random() * 80 + 10,
            y: Math.random() * 60 + 20,
            color: randWord.color
          };
        }
        return f;
      })
    );

    setTimeout(() => setActiveFlasher(null), 1500);
  };

  const resetGame = () => {
    setP1Score(0);
    setP2Score(0);
    setTimeLeft(100);
    generateInitialFishes();
    setTargetTense('Imperfecto');
    setActiveFlasher(null);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-cyan-900 text-white rounded-3xl border-4 border-cyan-400 shadow-xl overflow-hidden relative">
      {/* Ocean bubble details */}
      <div className="absolute top-[80%] left-[20%] w-6 h-6 bg-white/10 rounded-full animate-bounce pointer-events-none"></div>
      <div className="absolute top-[40%] right-[15%] w-8 h-8 bg-white/10 rounded-full animate-bounce delay-150 pointer-events-none"></div>
      <div className="absolute top-[20%] left-[75%] w-4 h-4 bg-white/10 rounded-full animate-bounce delay-75 pointer-events-none"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b-2 border-cyan-700 pb-3 relative z-10">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-cyan-200 tracking-tight flex items-center gap-2">
            🐠 4. Բառերի Ձկնորսություն (Ocean Hunt)
          </h2>
          <p className="text-xs text-cyan-300 font-bold">2 Խաղացող • Արագ կտտացրո՛ւ ճիշտ ժամանակաձևի կոճակներին՝ միավորներ հավաքելու համար</p>
        </div>
        <button 
          onClick={onBackToMenu}
          className="bg-cyan-800 hover:bg-cyan-700 text-white border-2 border-cyan-600 font-bold px-3 py-1.5 rounded-xl text-xs transition duration-150"
        >
          Դեպի Մենյու
        </button>
      </div>

      {/* Top Banner Tense target HUD */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center mb-4 relative z-10 select-none">
        <div className="bg-cyan-950/80 p-3 rounded-xl border border-cyan-700 flex justify-between px-4">
          <div className="text-xs">
            <span className="text-red-400 block font-black">👦🏻 ԳՈՌ</span>
            <span className="text-xl font-black text-red-300 font-mono">{p1Score} միավոր</span>
          </div>
          <div className="text-xs text-right">
            <span className="text-blue-400 block font-black">👧🏻 ԳԱՅԱՆԵ</span>
            <span className="text-xl font-black text-blue-300 font-mono">{p2Score} միավոր</span>
          </div>
        </div>

        {/* Central Active Mission Target */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 p-2.5 rounded-xl text-center border-2 border-amber-300 shadow flex flex-col items-center justify-center animate-pulse min-h-[64px]">
          <span className="text-[9px] uppercase font-black tracking-wider text-amber-950 block">Բռնե՛լ միայն հետևյալ ձևերը՝</span>
          <span className="text-sm sm:text-base font-black font-mono block leading-tight">
            {targetTense === 'Indefinido' ? 'Pretérito Indefinido' :
             targetTense === 'Imperfecto' ? 'Pretérito Imperfecto' : 'Pretérito Perfecto'}
          </span>
          <span className="text-[10px] font-black text-amber-950 bg-amber-300/60 px-2 py-0.5 rounded mt-0.5 leading-none">
            ({targetTense === 'Indefinido' ? 'Անցյալ կատարյալ' :
              targetTense === 'Imperfecto' ? 'Անցյալ անկատար' : 'Հարակատար անցյալ'})
          </span>
        </div>

        {/* Timer Box */}
        <div className="bg-cyan-950 text-cyan-300 p-3 rounded-xl text-center border border-cyan-700 font-bold font-mono">
          ⏱️ Ժամանակ՝ {timeLeft} վրկ
        </div>
      </div>

      {activeFlasher && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-yellow-400 text-slate-950 px-5 py-1.5 rounded-full border-2 border-white font-black text-xs z-50 shadow-md">
          {activeFlasher}
        </div>
      )}

      {timeLeft > 0 ? (
        /* Realtime Undersea Fishing area */
        <div className="bg-gradient-to-b from-cyan-900 to-teal-950 rounded-2xl border-4 border-cyan-800 h-[260px] sm:h-[320px] relative overflow-hidden p-4">
          {/* Floor grid */}
          <div className="absolute bottom-1 inset-x-0 h-4 bg-cyan-950/40 rounded-full"></div>

          {/* Swimming fish rendering */}
          {fishes.map((fish) => {
            const isRight = fish.direction === 'right';
            return (
              <div
                key={fish.id}
                className="absolute"
                style={{
                  left: `${fish.x}%`,
                  top: `${fish.y}%`,
                  transform: `scale(${fish.scale})`,
                  transition: 'left 100ms linear, top 100ms linear',
                  zIndex: 20
                }}
              >
                {/* Visual Fish Card containing Spanish Past verb */}
                <div 
                  className={`bg-gradient-to-r ${fish.color} p-3 rounded-2xl border-2 border-white/60 shadow-lg text-white font-extrabold flex flex-col items-center min-w-[110px] select-none hover:scale-105 transition duration-150`}
                >
                  <span className="text-2xl mb-1 select-none pointer-events-none">{isRight ? '🐠' : '🐟'}</span>
                  <span className="text-xs sm:text-sm font-black font-mono select-none pointer-events-none">{fish.word}</span>
                  
                  {/* Catch buttons for P1 and P2 */}
                  <div className="flex gap-1.5 mt-2.5 w-full pointer-events-auto">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCatch(fish.id, 'p1');
                      }}
                      className="bg-red-500 hover:bg-red-600 active:scale-95 text-[10px] sm:text-xs text-white font-black px-2.5 py-1.5 rounded-xl shadow cursor-pointer border border-white/20 grow flex items-center justify-center min-h-[30px] transition-all"
                    >
                      👦🏻 Գոռ
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCatch(fish.id, 'p2');
                      }}
                      className="bg-blue-500 hover:bg-blue-600 active:scale-95 text-[10px] sm:text-xs text-white font-black px-2.5 py-1.5 rounded-xl shadow cursor-pointer border border-white/20 grow flex items-center justify-center min-h-[30px] transition-all"
                    >
                      👧🏻 Գայանե
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Ocean Game Finish Stats */
        <div className="bg-white text-slate-800 p-8 rounded-3xl border-4 border-cyan-400 text-center shadow-lg relative">
          <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h3 className="text-2xl font-black text-slate-950">Ձկնորսությունն Ավարտվեց</h3>
          
          <div className="my-6 max-w-sm mx-auto p-5 bg-cyan-50 rounded-2xl border-2 border-cyan-200">
            <h4 className="font-extrabold text-xs uppercase tracking-widest text-cyan-800 mb-2">Վերջնական Դասվածքներ</h4>
            <div className="flex justify-between items-center text-lg font-black px-6">
              <span className="text-red-600">ԳՈՌ՝ {p1Score} միավոր</span>
              <span className="text-slate-400">vs</span>
              <span className="text-blue-600">ԳԱՅԱՆԵ՝ {p2Score} միավոր</span>
            </div>
            
            <div className="h-px bg-cyan-200 my-3"></div>

            <p className="text-sm font-black text-cyan-900">
              {p1Score === p2Score ? "🤝 Հավասա՛ր միավորներ: Երկուսդ էլ գիտեք անցյալը:" :
               p1Score > p2Score ? "🏆 ԳՈՌԸ ՀԱՂԹԵՑ!" : "🏆 ԳԱՅԱՆԵՆ ՀԱՂԹԵՑ!"}
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={resetGame}
              className="bg-cyan-600 hover:bg-cyan-700 text-white font-extrabold px-6 py-3 rounded-xl transition shadow flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Խաղալ Կրկին
            </button>
            <button
              onClick={onBackToMenu}
              className="bg-slate-700 hover:bg-slate-800 text-white font-extrabold px-6 py-3 rounded-xl transition shadow"
            >
              Դեպի Մենյու
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
