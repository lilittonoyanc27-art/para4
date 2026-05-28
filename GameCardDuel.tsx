import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Zap, Heart, Trophy, RefreshCw, Key } from 'lucide-react';

interface GameCardDuelProps {
  onBackToMenu: () => void;
}

const DUEL_PHRASES = [
  { text: "Ayer yo fui al cine.", tense: "Indefinido", hint: "Ayer (երեկ) -> կոնկրետ ավարտված գործողություն" },
  { text: "Siempre comprábamos helados de fresa.", tense: "Imperfecto", hint: "Siempre (միշտ) -> սովորություն անցյալում" },
  { text: "Esta tarde hemos visto un dragón.", tense: "Perfecto", hint: "Esta tarde -> այսօրվա դեռ չավարտված մաս" },
  { text: "De repente, empezó a llover.", tense: "Indefinido", hint: "De repente (հանկարծ) -> արագ գործողություն" },
  { text: "La princesa vivía en un gran torreón.", tense: "Imperfecto", hint: "Vivía -> նկարագրություն անցյալում" },
  { text: "Yo ya he terminado la tarea.", tense: "Perfecto", hint: "He terminado -> ներկայի հետ կապված արդյունք" },
  { text: "Anoche el perro ladró muy fuerte.", tense: "Indefinido", hint: "Anoche (երեկ գիշեր) -> ավարտված փաստ" },
  { text: "Cuando yo tenía diez años, jugaba ajedrez.", tense: "Imperfecto", hint: "Tenía, jugaba -> անցյալում տարիք ու սովորություն" },
];

export function GameCardDuel({ onBackToMenu }: GameCardDuelProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [currentPhrase, setCurrentPhrase] = useState(DUEL_PHRASES[0]);
  const [buzzedPlayer, setBuzzedPlayer] = useState<'p1' | 'p2' | null>(null);
  const [p1Hp, setP1Hp] = useState(100);
  const [p2Hp, setP2Hp] = useState(100);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [message, setMessage] = useState<string>("Սեղմի՛ր քո կոճակը՝ առաջինը արձագանքելու համար:");
  const [gameFinished, setGameFinished] = useState(false);
  const [winnerMessage, setWinnerMessage] = useState("");

  const handleBuzz = (player: 'p1' | 'p2') => {
    if (buzzedPlayer || gameFinished) return;
    setBuzzedPlayer(player);
    setMessage(`${player === 'p1' ? 'ԳՈՌ' : 'ԳԱՅԱՆԵ'}֊ն արձագանքեց առաջինը: Ընտրի՛ր ճիշտ պատասխանը.`);
  };

  const handleOption = (option: string) => {
    if (!buzzedPlayer || gameFinished) return;
    setSelectedOption(option);
    
    const isCorrect = option === currentPhrase.tense;
    const opponent = buzzedPlayer === 'p1' ? 'p2' : 'p1';

    if (isCorrect) {
      setMessage(`🎉 ՃԻՇՏ Է: ${buzzedPlayer === 'p1' ? 'Գոռը' : 'Գայանեն'} հարվածում է և վնասում հակառակորդին:`);
      // Subtract HP from opponent
      if (opponent === 'p1') {
        setP1Hp(prev => Math.max(0, prev - 25));
        setP2Score(prev => prev + 10);
      } else {
        setP2Hp(prev => Math.max(0, prev - 25));
        setP1Score(prev => prev + 10);
      }
    } else {
      setMessage(`❌ ՍԽԱԼ: ${buzzedPlayer === 'p1' ? 'Գոռը' : 'Գայանեն'} սխալվեց: ${opponent === 'p1' ? 'Գոռը' : 'Գայանեն'} ստանում է 10 միավոր:`);
      if (buzzedPlayer === 'p1') {
        setP2Score(prev => prev + 10);
        setP1Hp(prev => Math.max(0, prev - 15));
      } else {
        setP1Score(prev => prev + 10);
        setP2Hp(prev => Math.max(0, prev - 15));
      }
    }

    // Check Win conditions
    setTimeout(() => {
      // Check HP
      if (p1Hp - (isCorrect && opponent === 'p1' ? 25 : !isCorrect && buzzedPlayer === 'p1' ? 15 : 0) <= 0) {
        setWinnerMessage("🏆 ԳԱՅԱՆԵՆ (ԿԱՊՈՒՅՏ) ՀԱՂԹԵՑ ՄԵՆԱՄԱՐՏՈՒՄ։");
        setGameFinished(true);
        return;
      }
      if (p2Hp - (isCorrect && opponent === 'p2' ? 25 : !isCorrect && buzzedPlayer === 'p2' ? 15 : 0) <= 0) {
        setWinnerMessage("🏆 ԳՈՌԸ (ԿԱՐՄԻՐ) ՀԱՂԹԵՑ ՄԵՆԱՄԱՐՏՈՒՄ։");
        setGameFinished(true);
        return;
      }

      // Next phrase
      const nextIdx = (phraseIdx + 1) % DUEL_PHRASES.length;
      setPhraseIdx(nextIdx);
      setCurrentPhrase(DUEL_PHRASES[nextIdx]);
      setBuzzedPlayer(null);
      setSelectedOption(null);
      setMessage("Սեղմի՛ր քո կոճակը՝ առաջինը արձագանքելու համար:");
    }, 3000);
  };

  const resetGame = () => {
    setPhraseIdx(0);
    setCurrentPhrase(DUEL_PHRASES[0]);
    setBuzzedPlayer(null);
    setP1Hp(100);
    setP2Hp(100);
    setP1Score(0);
    setP2Score(0);
    setSelectedOption(null);
    setMessage("Սեղմի՛ր քո կոճակը՝ առաջինը արձագանքելու համար:");
    setGameFinished(false);
    setWinnerMessage("");
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-rose-50 rounded-3xl border-4 border-rose-400 shadow-xl overflow-hidden relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 border-b-2 border-rose-200 pb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-rose-800 tracking-tight flex items-center gap-2">
            <Zap className="w-7 h-7 text-yellow-500 fill-yellow-500 animate-pulse" />
            1. Քարտերի 3D Մենամարտ (Duel)
          </h2>
          <p className="text-xs text-rose-700 font-bold">2 Խաղացող • Ստուգի՛ր ռեակցիադ և իսպաներենի անցյալ ժամանակների իմացությունդ</p>
        </div>
        <button 
          onClick={onBackToMenu}
          className="bg-rose-100 hover:bg-rose-200 text-rose-800 border-2 border-rose-300 font-bold px-3 py-1.5 rounded-xl text-xs transition duration-150"
        >
          Դեպի Մենյու
        </button>
      </div>

      {/* 3D Battleground Frame */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch mb-6">
        {/* PLAYER 1: GOR (Red) */}
        <div className="md:col-span-3 bg-red-100 p-4 rounded-2xl border-3 border-red-400 flex flex-col justify-between shadow-sm">
          <div className="text-center">
            <span className="text-4xl">👦🏻</span>
            <h3 className="font-extrabold text-red-900 text-lg mt-1">Player 1: ԳՈՌ</h3>
            <p className="text-xs text-red-600 font-mono font-bold">Score: {p1Score}</p>
          </div>
          
          <div className="my-4">
            <div className="flex justify-between text-xs font-bold text-red-700 mb-1">
              <span>Կյանքեր (HP)</span>
              <span>{p1Hp}%</span>
            </div>
            <div className="w-full bg-red-200 rounded-full h-4 border border-red-300 overflow-hidden">
              <div 
                className="bg-red-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${p1Hp}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={() => handleBuzz('p1')}
            disabled={buzzedPlayer !== null || gameFinished}
            className={`w-full py-4 rounded-xl font-black text-white text-base shadow-md transform active:scale-95 transition ${
              buzzedPlayer === 'p1' 
                ? 'bg-amber-500 animate-ping ring-4 ring-amber-300' 
                : buzzedPlayer !== null
                ? 'bg-red-300 opacity-60 cursor-not-allowed'
                : 'bg-red-500 hover:bg-red-600 border-b-4 border-red-700 hover:border-red-800'
            }`}
          >
            {buzzedPlayer === 'p1' ? 'ԱՐՁԱԳԱՆՔԵՑ' : 'ԱՐՁԱԳԱՆՔԵԼ (Key: A)'}
          </button>
          <div className="text-[10px] text-center text-red-700 font-medium mt-1 select-none">
            Կարող եք սեղմել ստեղնաշարի <kbd className="bg-red-200 px-1 rounded font-bold border border-red-300">A</kbd> տառը
          </div>
        </div>

        {/* 3D ARENA MAIN CARD CARD */}
        <div className="md:col-span-6 flex flex-col justify-between bg-white p-5 rounded-2xl border-4 border-rose-300 shadow-md relative perspective-1000">
          {!gameFinished ? (
            <div className="flex flex-col h-full justify-between">
              {/* Perspective 3D rotation styling for kids */}
              <div 
                className="bg-gradient-to-tr from-amber-50 to-orange-50 p-6 rounded-xl border-2 border-amber-300 shadow-lg text-center transform duration-300 relative"
                style={{ transform: "rotateX(15deg) rotateY(-5deg) translateZ(10px)", transformStyle: "preserve-3d" }}
              >
                <span className="absolute top-2 left-2 text-xs font-bold uppercase text-amber-600 bg-white px-2 py-0.5 rounded border border-amber-200">
                  Խաղաքարտ
                </span>
                
                <h4 className="text-xl sm:text-2xl font-black text-slate-800 font-serif my-4">
                  « {currentPhrase.text} »
                </h4>
                
                {isAnsweredState() && (
                  <p className="text-xs font-bold text-amber-700 italic mt-2">
                     Հուշում․ {currentPhrase.hint}
                  </p>
                )}
              </div>

              {/* Status Message */}
              <div className="my-4 text-center">
                <div className="text-xs font-bold uppercase text-slate-400 mb-1">Կարգավիճակ</div>
                <p className="text-sm font-black text-rose-800 bg-rose-100/60 p-2 rounded-lg border border-rose-200">
                  {message}
                </p>
              </div>

              {/* Multiple Choice for the buzzed player */}
              <div className="space-y-2">
                {buzzedPlayer ? (
                  <div className="grid grid-cols-1 gap-2">
                    {["Indefinido", "Imperfecto", "Perfecto"].map((opt) => {
                      let color = "bg-violet-600 hover:bg-violet-700 text-white";
                      if (selectedOption) {
                        if (opt === currentPhrase.tense) {
                          color = "bg-green-500 text-white font-black";
                        } else if (opt === selectedOption) {
                          color = "bg-red-500 text-white";
                        } else {
                          color = "bg-gray-100 text-gray-400";
                        }
                      }
                      return (
                        <button
                          key={opt}
                          disabled={selectedOption !== null}
                          onClick={() => handleOption(opt)}
                          className={`py-2.5 px-4 rounded-xl text-sm font-bold shadow transition transform active:scale-95 ${color}`}
                        >
                          {opt === 'Indefinido' ? 'Pretérito Indefinido (կատարյալ)' :
                           opt === 'Imperfecto' ? 'Pretérito Imperfecto (անկատար)' :
                           'Pretérito Perfecto (հարակատար)'}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-xs text-slate-400 font-bold">
                    Սպասում ենք խաղացողներից մեկի արձագանքման սեղմմանը...
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Winner Screen inside Arena */
            <div className="flex flex-col items-center justify-center text-center h-full py-8">
              <Trophy className="w-16 h-16 text-yellow-500 animate-bounce mb-3" />
              <h3 className="text-xl sm:text-2xl font-black text-rose-900 mb-2">ՄԵՆԱՄԱՐՏՆ ԱՎԱՐՏՎԵՑ</h3>
              <p className="text-sm font-bold text-slate-700 bg-amber-100 p-3 rounded-xl border border-amber-300 mb-6">
                {winnerMessage}
              </p>
              <button
                onClick={resetGame}
                className="bg-rose-500 hover:bg-rose-600 text-white font-extrabold px-6 py-3 rounded-xl flex items-center gap-2 shadow-md transition"
              >
                <RefreshCw className="w-4 h-4" /> Խաղալ Նորից
              </button>
            </div>
          )}
        </div>

        {/* PLAYER 2: GAYANE (Blue) */}
        <div className="md:col-span-3 bg-blue-100 p-4 rounded-2xl border-3 border-blue-400 flex flex-col justify-between shadow-sm">
          <div className="text-center">
            <span className="text-4xl">👧🏻</span>
            <h3 className="font-extrabold text-blue-900 text-lg mt-1">Player 2: ԳԱՅԱՆԵ</h3>
            <p className="text-xs text-blue-600 font-mono font-bold">Score: {p2Score}</p>
          </div>

          <div className="my-4">
            <div className="flex justify-between text-xs font-bold text-blue-700 mb-1">
              <span>Կյանքեր (HP)</span>
              <span>{p2Hp}%</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-4 border border-blue-300 overflow-hidden">
              <div 
                className="bg-blue-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${p2Hp}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={() => handleBuzz('p2')}
            disabled={buzzedPlayer !== null || gameFinished}
            className={`w-full py-4 rounded-xl font-black text-white text-base shadow-md transform active:scale-95 transition ${
              buzzedPlayer === 'p2' 
                ? 'bg-amber-500 animate-ping ring-4 ring-amber-300' 
                : buzzedPlayer !== null
                ? 'bg-blue-300 opacity-60 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 border-b-4 border-blue-700 hover:border-blue-800'
            }`}
          >
            {buzzedPlayer === 'p2' ? 'ԱՐՁԱԳԱՆՔԵՑ' : 'ԱՐՁԱԳԱՆՔԵԼ (Key: L)'}
          </button>
          <div className="text-[10px] text-center text-blue-700 font-medium mt-1 select-none">
            Կարող եք սեղմել ստեղնաշարի <kbd className="bg-blue-200 px-1 rounded font-bold border border-blue-300">L</kbd> տառը
          </div>
        </div>
      </div>

      {/* Keyboard Listener component integration */}
      <KeyboardHandler onBuzz={handleBuzz} disabled={buzzedPlayer !== null || gameFinished} />
    </div>
  );

  function isAnsweredState() {
    return selectedOption !== null;
  }
}

// Global window event wrapper for robust keyboard PvP play
function KeyboardHandler({ onBuzz, disabled }: { onBuzz: (player: 'p1' | 'p2') => void; disabled: boolean }) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (disabled) return;
      const key = e.key.toLowerCase();
      if (key === 'a') {
        onBuzz('p1');
      } else if (key === 'l') {
        onBuzz('p2');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBuzz, disabled]);

  return null;
}
