import React, { useState } from 'react';
import { Volume2, Trophy, Clock, Star, Zap, HelpCircle } from 'lucide-react';

// Import components
import { AudioQuiz } from './AudioQuiz';
import { GameCardDuel } from './GameCardDuel';
import { GameBoardRace } from './GameBoardRace';
import { GameSoccer } from './GameSoccer';
import { GameFishermen } from './GameFishermen';
import { GameMemoryMatch } from './GameMemoryMatch';
import { GameTowerConjugate } from './GameTowerConjugate';

type ScreenType = 'audio_quiz' | 'card_duel' | 'board_race' | 'soccer' | 'fishermen' | 'memory' | 'tower';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('audio_quiz');
  
  // High tournament scores (starts with mockup scores 1250 / 980)
  const [scores, setScores] = useState({ p1: 1250, p2: 980 });

  // Function to add score to Gor (p1) or Gayane (p2)
  const addScore = (player: 'p1' | 'p2', amount: number) => {
    setScores(prev => ({
      ...prev,
      [player]: prev[player] + amount
    }));
  };

  // Helper dictionary for Armenian display descriptions
  const gameInfo = {
    audio_quiz: {
      tag: "ԱՈՒԴԻՈ ՎԻԿՏՈՐԻՆԱ",
      title: "Լսողական հմտությունների մարտահրավեր",
      desc: "Լսի՛ր իսպաներեն ձայնագրությունը և գուշակի՛ր ճիշտ անցյալ ժամանակաձևը:"
    },
    card_duel: {
      tag: "ՔԱՐՏԵՐԻ ՄԵՆԱՄԱՐՏ",
      title: "🥊 Duelo de Verbos",
      desc: "Արագ արձագանքի՛ր և ընտրի՛ր ճիշտ բայաձևը՝ հակառակորդին հաղթելու համար:"
    },
    board_race: {
      tag: "ԺԱՄԱՆԱԿԻ ԱՐՇԱՎ",
      title: "🏁 Carrera Verbal",
      desc: "Գլորի՛ր զառը, անցի՛ր վիկտորինայի պատնեշները և առաջինը հասի՛ր եզրագծին:"
    },
    soccer: {
      tag: "ԲԱՅԱԿԱՆ ՖՈՒՏԲՈԼ",
      title: "🏰 Castillo Conjugado / Penalty",
      desc: "Հարվածի՛ր 11-մետրանոցը՝ ճիշտ կոնյուգացիաներ իրականացնելով:"
    },
    fishermen: {
      tag: "ԲԱՌԵՐԻ ՁԿՆՈՐՍՈՒԹՅՈՒՆ",
      title: "🌀 Portal Pasado (Ocean Match)",
      desc: "Որսա՛ ճիշտ անցյալ ժամանակաձևով օժտված բայական ձկնիկները խորանից:"
    },
    memory: {
      tag: "ՓԱԶԼ ՄՐՑԱՎԱԶՔ",
      title: "🧩 Puzzle Temporal (Memory Match)",
      desc: "Գտի՛ր անցյալ ժամանակաձևի բայի և նրա հայերեն բացատրության զույգը:"
    },
    tower: {
      tag: "ԲԱՅԱԿԱՆ ԱՇՏԱՐԱԿ",
      title: "🏗️ Torre Imperfecta (Stacking)",
      desc: "Պատասխանի՛ր ճիշտ և կառուցի՛ր ամենաբարձր բայական աշտարակը:"
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FFF9C4] p-4 sm:p-6 text-[#424242] flex flex-col justify-center items-center select-none font-sans">
      <div className="w-full max-w-6xl bg-[#FFF9C4] flex flex-col p-1 sm:p-3 overflow-hidden rounded-[2.5rem]">
        
        {/* TOP HEADER: Vibrant Orange bar strictly styled following the template */}
        <header className="h-auto py-3 md:h-20 bg-[#FF7043] rounded-3xl flex flex-col md:flex-row items-center justify-between px-6 sm:px-8 shadow-lg border-b-4 border-[#D84315] mb-6 gap-3 select-none">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveScreen('audio_quiz')}>
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-md border-b-2 border-slate-300">
              🏆
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase leading-none">
                ¡Concurso de Pasados!
              </h1>
              <span className="text-[10px] text-amber-100 font-extrabold uppercase tracking-widest">
                Իսպաներեն Անցյալ Ժամանակաձևերի Մրցույթ
              </span>
            </div>
          </div>

          {/* Persistent Multiplayer Duel Scores */}
          <div className="flex gap-3 sm:gap-4 items-center text-white font-bold select-none">
            {/* Player Gor score card */}
            <div className="bg-[#F4511E] px-4 py-1.5 sm:py-2 rounded-2xl flex flex-col items-center justify-center border-b-2 border-[#D84315] min-w-[90px] shadow-sm">
              <span className="text-xs uppercase font-extrabold tracking-wider text-red-150">👦🏻 ԳՈՌ (P1)</span>
              <span className="text-xl sm:text-2xl font-black tracking-tight">{scores.p1.toLocaleString()}</span>
            </div>
            
            <div className="text-xl sm:text-2xl font-black italic tracking-wider text-amber-200">
              VS
            </div>
            
            {/* Player Gayane score card */}
            <div className="bg-[#F4511E] px-4 py-1.5 sm:py-2 rounded-2xl flex flex-col items-center justify-center border-b-2 border-[#D84315] min-w-[90px] shadow-sm">
              <span className="text-xs uppercase font-extrabold tracking-wider text-blue-150">👧🏻 ԳԱՅԱՆԵ (P2)</span>
              <span className="text-xl sm:text-2xl font-black tracking-tight">{scores.p2.toLocaleString()}</span>
            </div>

            {/* Score reset button */}
            <button
              onClick={() => setScores({ p1: 0, p2: 0 })}
              title="Զրոյացնել միավորները"
              className="bg-[#D84315] hover:bg-[#b7370e] text-amber-100 p-2 sm:px-3 sm:py-2 rounded-2xl border-b-2 border-[#9e2d09] flex items-center justify-center gap-1.5 transition duration-150 hover:scale-105 active:scale-95 cursor-pointer shadow-md text-xs sm:text-sm font-black"
            >
              🔄 <span className="hidden md:inline uppercase tracking-wider text-[10px]">ԶՐՈՅԱՑՆԵԼ</span>
            </button>
          </div>
        </header>

        {/* MAIN AREA: Grid structure with 12 cols as defined */}
        <main className="flex-1 grid grid-cols-12 gap-6 min-h-0">
          
          {/* LEFT SECTION (Col Span 8 on Large, Col Span 12 on mobile): Active Game Viewport */}
          <section className="col-span-12 lg:col-span-8 bg-white rounded-[2.5rem] border-4 border-[#81C784] shadow-xl p-4 sm:p-5 flex flex-col relative overflow-hidden min-h-[520px]">
            {/* Corner floating current activity tag */}
            <div className="absolute top-0 right-0 p-3 sm:p-4 z-20">
              <span className="bg-[#81C784] text-white font-black px-4 py-1.5 rounded-full text-[10px] sm:text-xs tracking-wider uppercase shadow-sm">
                {gameInfo[activeScreen].tag}
              </span>
            </div>

            {/* Title / Description Area of left column */}
            <div className="mb-4 pr-32">
              <h2 className="text-xl sm:text-2xl font-black text-[#2E7D32] flex items-center gap-2">
                {gameInfo[activeScreen].title}
              </h2>
              <p className="text-xs text-slate-500 font-bold max-w-md">{gameInfo[activeScreen].desc}</p>
            </div>

            {/* Dynamic mounting of whichever game screen is selected */}
            <div className="flex-1 flex flex-col justify-center min-h-0 relative">
              {activeScreen === 'audio_quiz' && (
                <AudioQuiz onBackToMenu={() => {}} />
              )}
              {activeScreen === 'card_duel' && (
                <GameCardDuel onBackToMenu={() => setActiveScreen('audio_quiz')} />
              )}
              {activeScreen === 'board_race' && (
                <GameBoardRace onBackToMenu={() => setActiveScreen('audio_quiz')} />
              )}
              {activeScreen === 'soccer' && (
                <GameSoccer onBackToMenu={() => setActiveScreen('audio_quiz')} />
              )}
              {activeScreen === 'fishermen' && (
                <GameFishermen onBackToMenu={() => setActiveScreen('audio_quiz')} />
              )}
              {activeScreen === 'memory' && (
                <GameMemoryMatch onBackToMenu={() => setActiveScreen('audio_quiz')} />
              )}
              {activeScreen === 'tower' && (
                <GameTowerConjugate onBackToMenu={() => setActiveScreen('audio_quiz')} />
              )}
            </div>
          </section>

          {/* RIGHT ASIDE: Games selectors & special prompts */}
          <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            
            {/* 2P GAMES MENU (Vibrant blue block) */}
            <div className="bg-[#64B5F6] rounded-[2rem] p-5 sm:p-6 border-b-4 border-[#1E88E5] flex-1 flex flex-col shadow-lg">
              <h2 className="text-white text-lg sm:text-xl font-black uppercase mb-3 flex items-center gap-2">
                <span>🎮</span> 2P Խաղեր (Bilingual)
              </h2>
              <p className="text-[11px] text-blue-100 font-bold mb-4">Ընտրե՛ք խաղերից որևէ մեկը՝ միասին մրցելու համար</p>
              
              {/* 3D-styled games grids */}
              <div className="grid grid-cols-2 gap-3 flex-1">
                {/* 1. Carrera Verbal (Board Race) */}
                <button
                  onClick={() => setActiveScreen('board_race')}
                  className={`rounded-2xl p-3 flex flex-col items-center justify-center border-2 transition duration-200 cursor-pointer ${
                    activeScreen === 'board_race'
                      ? 'bg-white border-white scale-105 text-blue-900 shadow-md font-extrabold'
                      : 'bg-white/10 hover:bg-white/20 border-white/35 text-white'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl mb-1">🏁</span>
                  <span className="text-[10px] font-black text-center leading-tight uppercase">Carrera Verbal</span>
                  <span className="text-[8px] opacity-75 font-bold">Ժամանակի Արշավ</span>
                </button>

                {/* 2. Puzzle Temporal (Memory Match) */}
                <button
                  onClick={() => setActiveScreen('memory')}
                  className={`rounded-2xl p-3 flex flex-col items-center justify-center border-2 transition duration-200 cursor-pointer ${
                    activeScreen === 'memory'
                      ? 'bg-white border-white scale-105 text-blue-900 shadow-md font-extrabold'
                      : 'bg-white/10 hover:bg-white/20 border-white/35 text-white'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl mb-1">🧩</span>
                  <span className="text-[10px] font-black text-center leading-tight uppercase">Puzzle Temporal</span>
                  <span className="text-[8px] opacity-75 font-bold">Փազլ Մրցավազք</span>
                </button>

                {/* 3. Duelo de Verbos (Duel Cards) */}
                <button
                  onClick={() => setActiveScreen('card_duel')}
                  className={`rounded-2xl p-3 flex flex-col items-center justify-center border-2 transition duration-200 cursor-pointer ${
                    activeScreen === 'card_duel'
                      ? 'bg-white border-white scale-105 text-blue-900 shadow-md font-extrabold'
                      : 'bg-white/10 hover:bg-white/20 border-white/35 text-white'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl mb-1">🥊</span>
                  <span className="text-[10px] font-black text-center leading-tight uppercase">Duelo de Verbos</span>
                  <span className="text-[8px] opacity-75 font-bold">Բայերի Մենամարտ</span>
                </button>

                {/* 4. Torre Imperfecta (Conjugation Tower) */}
                <button
                  onClick={() => setActiveScreen('tower')}
                  className={`rounded-2xl p-3 flex flex-col items-center justify-center border-2 transition duration-200 cursor-pointer ${
                    activeScreen === 'tower'
                      ? 'bg-white border-white scale-105 text-blue-900 shadow-md font-extrabold'
                      : 'bg-white/10 hover:bg-white/20 border-white/35 text-white'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl mb-1">🏗️</span>
                  <span className="text-[10px] font-black text-center leading-tight uppercase">Torre Imperfecta</span>
                  <span className="text-[8px] opacity-75 font-bold font-mono">Բայական Աշտարակ</span>
                </button>

                {/* 5. Portal Pasado (Ocean Word hunt / Fishermen) */}
                <button
                  onClick={() => setActiveScreen('fishermen')}
                  className={`rounded-2xl p-3 flex flex-col items-center justify-center border-2 transition duration-200 cursor-pointer ${
                    activeScreen === 'fishermen'
                      ? 'bg-white border-white scale-105 text-blue-900 shadow-md font-extrabold'
                      : 'bg-white/10 hover:bg-white/20 border-white/35 text-white'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl mb-1">🌀</span>
                  <span className="text-[10px] font-black text-center leading-tight uppercase">Portal Pasado</span>
                  <span className="text-[8px] opacity-75 font-bold">Բառերի Ձկնորսություն</span>
                </button>

                {/* 6. Castillo Conjugado (Soccer Penalty / Shooter) */}
                <button
                  onClick={() => setActiveScreen('soccer')}
                  className={`rounded-2xl p-3 flex flex-col items-center justify-center border-2 transition duration-200 cursor-pointer ${
                    activeScreen === 'soccer'
                      ? 'bg-white border-white scale-105 text-blue-900 shadow-md font-extrabold'
                      : 'bg-white/10 hover:bg-white/20 border-white/35 text-white'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl mb-1">🏰</span>
                  <span className="text-[10px] font-black text-center leading-tight uppercase">Castillo Conjugado</span>
                  <span className="text-[8px] opacity-75 font-bold">Բայական Ֆուտբոլ</span>
                </button>
              </div>
            </div>

            {/* NEXT CHALLENGE BOX (Vibrant Purple block) */}
            <div className="bg-[#BA68C8] rounded-[2rem] p-5 sm:p-6 border-b-4 border-[#8E24AA] h-40 flex flex-col justify-center items-center text-center text-white shadow-lg relative overflow-hidden select-none">
              <div className="absolute top-2 right-2 text-yellow-300">
                <Star className="w-5 h-5 fill-current animate-pulse" />
              </div>
              <div className="text-4xl mb-1">⭐️</div>
              <p className="font-extrabold uppercase text-xs tracking-wider mb-0.5">Հաջորդ Մարտահրավերը</p>
              <p className="text-[10px] opacity-90 italic">El Laberinto de los Recuerdos (3D)</p>
              
              <div className="mt-4 w-full bg-white/30 h-1.5 rounded-full overflow-hidden">
                <div className="bg-yellow-300 h-full w-[65%] animate-pulse"></div>
              </div>
              <span className="text-[8px] tracking-wide uppercase font-extrabold text-purple-200 mt-2">
                Անցյալի Բայերի Գիտակ կոչմանը՝ 65%
              </span>
            </div>

          </aside>
        </main>
      </div>
    </div>
  );
}
