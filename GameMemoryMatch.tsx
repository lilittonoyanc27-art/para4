import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Star, Heart, Award, HelpCircle } from 'lucide-react';

interface GameMemoryMatchProps {
  onBackToMenu: () => void;
}

interface CardType {
  id: number;
  label: string;
  matchId: number; // Cards with same matchId match
  isFlipped: boolean;
  isMatched: boolean;
  type: 'verb' | 'desc';
}

const MEMORY_PAIRS = [
  { matchId: 1, verb: "Ayer comí", desc: "Indefinido (Ես կերա)" },
  { matchId: 2, verb: "Siempre jugaba", desc: "Imperfecto (Միշտ խաղում էի)" },
  { matchId: 3, verb: "Hoy he comido", desc: "Perfecto (Այսօր կերել եմ)" },
  { matchId: 4, verb: "Ella escribió", desc: "Indefinido (Նա գրեց)" },
  { matchId: 5, verb: "Ellos vivían", desc: "Imperfecto (Նրանք ապրում էին)" },
  { matchId: 6, verb: "Ya hemos ido", desc: "Perfecto (Արդեն գնացել ենք)" },
];

export function GameMemoryMatch({ onBackToMenu }: GameMemoryMatchProps) {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [turn, setTurn] = useState<'p1' | 'p2'>('p1');
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [message, setMessage] = useState<string>("Սկսի՛ր խաղը․ բացի՛ր 2 քարտ դաշտից գտնելու համար զույգերը:");
  const [gameFinished, setGameFinished] = useState(false);

  useEffect(() => {
    initGame();
  }, []);

  const initGame = () => {
    // Generate deck of cards
    const deck: CardType[] = [];
    MEMORY_PAIRS.forEach((pair) => {
      deck.push({
        id: pair.matchId * 10,
        label: pair.verb,
        matchId: pair.matchId,
        isFlipped: false,
        isMatched: false,
        type: 'verb'
      });
      deck.push({
        id: pair.matchId * 10 + 1,
        label: pair.desc,
        matchId: pair.matchId,
        isFlipped: false,
        isMatched: false,
        type: 'desc'
      });
    });

    // Shuffle
    const shuffled = deck.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedIndices([]);
    setTurn('p1');
    setP1Score(0);
    setP2Score(0);
    setMessage("ԳՈՌԻ հերթն է: Բացի՛ր երկու համապատասխան քարտեր:");
    setGameFinished(false);
  };

  const handleCardClick = (index: number) => {
    if (flippedIndices.length >= 2 || cards[index].isFlipped || cards[index].isMatched) return;

    // Flip the clicked card
    const updatedCards = [...cards];
    updatedCards[index].isFlipped = true;
    setCards(updatedCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const idx1 = newFlipped[0];
      const idx2 = newFlipped[1];
      const card1 = cards[idx1];
      const card2 = cards[idx2];

      const isMatch = card1.matchId === card2.matchId && card1.type !== card2.type;

      if (isMatch) {
        // Matched!
        setTimeout(() => {
          const matchedCards = updatedCards.map((c, i) => {
            if (i === idx1 || i === idx2) {
              return { ...c, isMatched: true };
            }
            return c;
          });
          setCards(matchedCards);
          setFlippedIndices([]);

          // Give points
          if (turn === 'p1') {
            setP1Score(prev => prev + 10);
            setMessage("🎉 ԳՈՌԸ գտավ զույգը! +10 միավոր: Գո՛ռը շարունակում է իր հերթը:");
          } else {
            setP2Score(prev => prev + 10);
            setMessage("🎉 ԳԱՅԱՆԵՆ գտավ զույգը! +10 միավոր: Գայանե՛ն շարունակում է իր հերթը:");
          }

          // Check if all matched
          const allMatched = matchedCards.every(c => c.isMatched);
          if (allMatched) {
            setGameFinished(true);
          }
        }, 800);
      } else {
        // Did not match
        setTimeout(() => {
          const unflippedCards = updatedCards.map((c, i) => {
            if (i === idx1 || i === idx2) {
              return { ...c, isFlipped: false };
            }
            return c;
          });
          setCards(unflippedCards);
          setFlippedIndices([]);

          // Change turn
          const nextPlayer = turn === 'p1' ? 'p2' : 'p1';
          setTurn(nextPlayer);
          setMessage(`❌ Սխալ զույգ: Հերթն անցնում է ${nextPlayer === 'p1' ? 'ԳՈՌԻՆ' : 'ԳԱՅԱՆԵԻՆ'}:`);
        }, 1200);
      }
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-[#E8F5E9] rounded-3xl border-4 border-[#4CAF50] shadow-xl overflow-hidden relative">
      <div className="flex justify-between items-center mb-4 border-b-2 border-green-200 pb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-green-800 tracking-tight flex items-center gap-2">
            🧩 5. Փազլ Մրցավազք (Temporal Puzzle)
          </h2>
          <p className="text-xs text-green-700 font-bold">2 Խաղացող • Գտեք իսպաներեն անցյալ բայաձևի և նրա նշանակության ճիշտ զույգը</p>
        </div>
        <button 
          onClick={onBackToMenu}
          className="bg-green-100 hover:bg-green-200 text-green-800 border-2 border-green-300 font-bold px-3 py-1.5 rounded-xl text-xs transition duration-150"
        >
          Դեպի Մենյու
        </button>
      </div>

      {/* Scoreboard */}
      <div className="bg-[#2E7D32] text-white p-3.5 rounded-2xl border-2 border-green-800 flex justify-around items-center mb-5 font-mono shadow-inner select-none">
        <div className="text-center">
          <div className="text-[10px] text-green-300 font-black">👦🏻 ԳՈՌ</div>
          <div className="text-2xl font-black text-red-200">{p1Score} միավոր</div>
        </div>
        <div className="text-center bg-[#1B5E20] px-4 py-1.5 rounded-xl border border-green-900 text-xs font-black">
          ՃԻՇՏ ԶՈՒՅԳԻ ՀԱՄԱՐ +10
        </div>
        <div className="text-center">
          <div className="text-[10px] text-green-300 font-black">👧🏻 ԳԱՅԱՆԵ</div>
          <div className="text-2xl font-black text-[#64B5F6]">{p2Score} միավոր</div>
        </div>
      </div>

      {!gameFinished ? (
        <div className="flex flex-col gap-4">
          <div className="p-3 bg-white border-2 border-green-200 rounded-xl text-center">
            <span className="text-xs font-black uppercase text-green-700 block mb-1">Գործողությունների ընթացք</span>
            <p className="text-sm font-black text-green-900">{message}</p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 bg-white p-4 rounded-3xl border-4 border-dashed border-green-300">
            {cards.map((card, idx) => {
              const isRevealed = card.isFlipped || card.isMatched;
              
              return (
                <button
                  key={idx}
                  onClick={() => handleCardClick(idx)}
                  className={`aspect-[4/3] rounded-2xl transition-all duration-300 transform font-bold text-xs sm:text-sm flex flex-col items-center justify-center p-2 relative shadow-md select-none border-3 ${
                    card.isMatched 
                      ? 'bg-green-100 border-green-500 text-green-800 opacity-60' 
                      : card.isFlipped
                      ? 'bg-white border-green-500 text-slate-800'
                      : 'bg-gradient-to-tr from-[#81C784] to-[#4CAF50] border-green-600 hover:scale-105 hover:shadow-lg'
                  }`}
                >
                  {isRevealed ? (
                    <div className="text-center">
                      <span className={`text-[9px] uppercase tracking-wider font-extrabold block mb-1 ${
                        card.type === 'verb' ? 'text-blue-600' : 'text-purple-600'
                      }`}>
                        {card.type === 'verb' ? 'բայաձև' : 'նշանակություն'}
                      </span>
                      <span className="font-extrabold break-normal leading-tight text-slate-800 text-xs sm:text-sm">
                        {card.label}
                      </span>
                    </div>
                  ) : (
                    <div className="text-center text-white font-black">
                      <HelpCircle className="w-6 h-6 mx-auto mb-1 text-white opacity-80" />
                      ❓
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Winner Card screen */
        <div className="bg-white p-8 rounded-3xl border-4 border-[#4CAF50] text-center shadow-lg relative">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h3 className="text-2xl font-black text-slate-900">Խաղն Ավարտվեց</h3>
          
          <div className="my-6 max-w-sm mx-auto p-5 bg-green-50 rounded-2xl border-2 border-green-300">
            <h4 className="font-black text-xs uppercase tracking-widest text-green-800 mb-2">Վերջնական Արդյունք</h4>
            <div className="flex justify-between items-center text-lg font-black px-6">
              <span className="text-red-600">ԳՈՌ՝ {p1Score} ⭐</span>
              <span className="text-slate-400">vs</span>
              <span className="text-[#1E88E5]">ԳԱՅԱՆԵ՝ {p2Score} ⭐</span>
            </div>
            
            <div className="h-px bg-green-200 my-3"></div>

            <p className="text-sm font-black text-green-950">
              {p1Score === p2Score ? "🤝 Ոչ-ոքի! Դուք երկուսդ էլ գերազանց հիշողություն ունեք:" :
               p1Score > p2Score ? "🏆 ԳՈՌԸ ՀԱՂԹԵՑ!" : "🏆 ԳԱՅԱՆԵՆ ՀԱՂԹԵՑ!"}
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={initGame}
              className="bg-green-500 hover:bg-green-600 text-white font-extrabold px-6 py-3 rounded-xl transition flex items-center gap-2 shadow"
            >
              <RefreshCw className="w-4 h-4" /> Խաղալ Նորից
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
