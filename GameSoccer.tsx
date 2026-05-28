import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Play, Star, AlertCircle, Sparkles, RefreshCw } from 'lucide-react';

interface GameSoccerProps {
  onBackToMenu: () => void;
}

interface PenaltyShot {
  subject: string;
  verb: string;
  timeIndicator: string;
  options: string[];
  correctIdx: number;
  explanation: string;
  tense: string;
  tenseArm: string;
}

const PENALTY_SHOTS: PenaltyShot[] = [
  {
    subject: "Ayer yo",
    verb: "escribir",
    timeIndicator: "una carta en español.",
    options: ["escribí", "escribía", "he escrito"],
    correctIdx: 0,
    tense: "Pretérito Indefinido",
    tenseArm: "Անցյալ կատարյալ ժամանակաձև (Indefinido)",
    explanation: "Ayer (երեկ) = Pretérito Indefinido: escribir -> escribí."
  },
  {
    subject: "Cada tarde nosotros",
    verb: "jugar",
    timeIndicator: "al fútbol en el parque.",
    options: ["jugamos", "jugábamos", "jugaron"],
    correctIdx: 1,
    tense: "Pretérito Imperfecto",
    tenseArm: "Անցյալ անկատար ժամանակաձև (Imperfecto)",
    explanation: "Cada tarde (ամեն կեսօր) = սովորություն անցյալում -> jugábamos."
  },
  {
    subject: "Esta mañana Juan",
    verb: "comer",
    timeIndicator: "un bocadillo sabroso.",
    options: ["comió", "comía", "ha comido"],
    correctIdx: 2,
    tense: "Pretérito Perfecto",
    tenseArm: "Հարակատար անցյալ ժամանակաձև (Perfecto)",
    explanation: "Esta mañana (այս առավոտ) = Pretérito Perfecto -> ha comido."
  },
  {
    subject: "De repente, ellos",
    verb: "salir",
    timeIndicator: "corriendo de la clase.",
    options: ["salieron", "salían", "han salido"],
    correctIdx: 0,
    tense: "Pretérito Indefinido",
    tenseArm: "Անցյալ կատարյալ ժամանակաձև (Indefinido)",
    explanation: "De repente (հանկարծակի) = արագ ավարտված գործողություն -> salieron."
  },
  {
    subject: "Cuando eras adolescente, tú",
    verb: "vivir",
    timeIndicator: "en Madrid.",
    options: ["viviste", "vivías", "has vivido"],
    correctIdx: 1,
    tense: "Pretérito Imperfecto",
    tenseArm: "Անցյալ անկատար ժամանակաձև (Imperfecto)",
    explanation: "Անցյալի տարիք/ժամանակաշրջան նկարագրելիս = Imperfecto -> vivías."
  },
  {
    subject: "Hace cinco minutos yo",
    verb: "beber",
    timeIndicator: "un zumo refrescante.",
    options: ["bebí", "bebía", "he bebido"],
    correctIdx: 2,
    tense: "Pretérito Perfecto",
    tenseArm: "Հարակատար անցյալ ժամանակաձև (Perfecto)",
    explanation: "Hace cinco minutos (5 րոպե առաջ, կապված է ներկայի հետ) = ha bebido / he bebido."
  },
];

export function GameSoccer({ onBackToMenu }: GameSoccerProps) {
  const [shotIdx, setShotIdx] = useState(0);
  const [p1Goals, setP1Goals] = useState(0);
  const [p2Goals, setP2Goals] = useState(0);
  const [turn, setTurn] = useState<'p1' | 'p2'>('p1');
  const [ballState, setBallState] = useState<'idle' | 'shooting-correct' | 'shooting-wrong'>('idle');
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [scoreMessage, setScoreMessage] = useState("Սեղմի՛ր ճիշտ բայաձևի վրա՝ գոլ խփելու համար:");
  const [quizFinished, setQuizFinished] = useState(false);

  const currentShot = PENALTY_SHOTS[shotIdx];

  const handleShoot = (optIdx: number) => {
    if (selectedOpt !== null || ballState !== 'idle') return;
    setSelectedOpt(optIdx);

    const isCorrect = optIdx === currentShot.correctIdx;
    if (isCorrect) {
      setBallState('shooting-correct');
      setScoreMessage("⚽️ ԳՈ՜Ո՜Ո՜Լ: Հրաշալի հարված դեպի անկյունակ!");
      if (turn === 'p1') {
        setP1Goals(prev => prev + 1);
      } else {
        setP2Goals(prev => prev + 1);
      }
    } else {
      setBallState('shooting-wrong');
      setScoreMessage("🧤 ՍԵՅՎ: Դարպասապահը սքանչելիորեն որսաց գնդակը:");
    }

    // Wait and switch shot
    setTimeout(() => {
      setBallState('idle');
      setSelectedOpt(null);

      if (shotIdx < PENALTY_SHOTS.length - 1) {
        setShotIdx(prev => prev + 1);
        setTurn(turn === 'p1' ? 'p2' : 'p1');
        setScoreMessage("Սեղմի՛ր ճիշտ բայաձևի վրա՝ գոլ խփելու համար:");
      } else {
        setQuizFinished(true);
      }
    }, 2000);
  };

  const restartGame = () => {
    setShotIdx(0);
    setP1Goals(0);
    setP2Goals(0);
    setTurn('p1');
    setBallState('idle');
    setSelectedOpt(null);
    setScoreMessage("Սեղմի՛ր ճիշտ բայաձևի վրա՝ գոլ խփելու համար:");
    setQuizFinished(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-emerald-50 rounded-3xl border-4 border-emerald-500 shadow-xl overflow-hidden relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b-2 border-emerald-200 pb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-emerald-800 tracking-tight flex items-center gap-2">
            ⚽️ 3. Բայական Ֆուտբոլ (Penalty)
          </h2>
          <p className="text-xs text-emerald-700 font-bold">2 Խաղացող • Ճիշտ խոնարհիր բայերը անցյալ համապատասխան ձևով և գոլ խփիր</p>
        </div>
        <button 
          onClick={onBackToMenu}
          className="bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border-2 border-emerald-300 font-bold px-3 py-1.5 rounded-xl text-xs transition duration-150"
        >
          Դեպի Մենյու
        </button>
      </div>

      {/* Scoreboard block */}
      <div className="bg-emerald-900 text-white p-3.5 rounded-2xl border-2 border-emerald-700 flex justify-around items-center mb-5 font-mono shadow-inner select-none">
        <div className="text-center">
          <div className="text-[10px] text-emerald-300 font-black">👦🏻 ԳՈՌ</div>
          <div className="text-2xl font-black text-red-400">{p1Goals} Գոլ</div>
        </div>
        <div className="text-center bg-emerald-850 px-4 py-1.5 rounded-xl border border-emerald-800 text-xs font-black">
          ՏՈՒԳԱՆԱՅԻՆՆԵՐ ({shotIdx + 1}/{PENALTY_SHOTS.length})
        </div>
        <div className="text-center">
          <div className="text-[10px] text-emerald-300 font-black">👧🏻 ԳԱՅԱՆԵ</div>
          <div className="text-2xl font-black text-blue-400">{p2Goals} Գոլ</div>
        </div>
      </div>

      {!quizFinished ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* LEFT: 3D FOOTBALL GOAL GRAPHIC FIELD */}
          <div className="md:col-span-7 bg-green-700 p-4 rounded-3xl border-4 border-green-800 min-h-[260px] sm:min-h-[300px] flex flex-col justify-between relative overflow-hidden shadow-inner perspective-1000">
            {/* Field lines */}
            <div className="absolute inset-0 bg-radial-gradient from-green-500 to-green-800 opacity-90 pointer-events-none"></div>
            <div className="absolute bottom-0 inset-x-0 h-[40%] border-t-4 border-white/30 rounded-t-full pointer-events-none"></div>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full pointer-events-none"></div>

            {/* Football Goal layout with targets */}
            <div className="border-t-6 border-x-6 border-white h-[110px] sm:h-[130px] w-[85%] mx-auto mt-6 bg-green-900/60 rounded-t-lg relative flex items-center justify-around z-30 shadow-lg select-none">
              {/* Goal net details */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>

              {/* Keepie mascot in middle */}
              <div className={`absolute bottom-2 left-1/2 -translate-x-1/2 transition duration-500 text-3xl sm:text-4xl pointer-events-none z-10 ${
                ballState === 'shooting-wrong' ? 'translate-x-10 scale-110' : ballState === 'shooting-correct' ? '-translate-x-16 opacity-70' : 'animate-bounce'
              }`}>
                🧤🐻
              </div>

              {/* Left/Middle/Right options as targets inside the Goal Net */}
              {currentShot.options.map((option, idx) => {
                const isSelected = idx === selectedOpt;
                return (
                  <button
                    key={idx}
                    disabled={selectedOpt !== null}
                    onClick={() => handleShoot(idx)}
                    className={`h-12 w-[30%] sm:h-14 rounded-xl flex items-center justify-center border-2 border-dashed border-white font-black text-xs sm:text-sm cursor-pointer shadow-md select-none outline-none transform active:scale-95 transition-all z-20 ${
                      isSelected 
                        ? idx === currentShot.correctIdx 
                          ? 'bg-green-500 text-white border-solid' 
                          : 'bg-red-500 text-white border-solid'
                        : 'bg-white/95 text-slate-800 hover:bg-yellow-100'
                    }`}
                  >
                    ⚽️ {option}
                  </button>
                );
              })}
            </div>

            {/* BALL FLING COMPONENT */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
              <motion.div
                animate={
                  ballState === 'shooting-correct' 
                    ? { y: [-20, -110], x: [-10, -50], scale: [1, 0.45], rotate: [0, 720] } 
                    : ballState === 'shooting-wrong'
                    ? { y: [-20, -90], x: [10, 40], scale: [1, 0.5], rotate: [0, 540] }
                    : { y: 0, x: 0, scale: 1 }
                }
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg relative font-black text-lg select-none border-2 border-slate-700"
              >
                ⚽️
              </motion.div>
            </div>
          </div>

          {/* RIGHT: TASK PANEL */}
          <div className="md:col-span-5 flex flex-col justify-between bg-white p-5 rounded-2xl border-4 border-emerald-200">
            <div>
              <div className={`p-3 rounded-xl border flex items-center gap-2 mb-4 ${
                turn === 'p1' ? 'bg-red-50 border-red-200 text-red-900' : 'bg-blue-50 border-blue-200 text-blue-900'
              }`}>
                <span className="text-xl">{turn === 'p1' ? '👦🏻' : '👧🏻'}</span>
                <div>
                  <h4 className="text-xs font-black uppercase">Հերթը՝</h4>
                  <p className="text-sm font-bold">{turn === 'p1' ? 'Գոռ (Կարմիր խաղացող)' : 'Գայանե (Կապույտ խաղացող)'}</p>
                </div>
              </div>

              {/* Tense Identifier Badge */}
              <div className="mb-4 bg-[#FFF3E0] border-2 border-[#FFE0B2] p-3 rounded-2xl flex flex-col items-center">
                <span className="text-[10px] font-black uppercase text-[#EF6C00] tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#EF6C00]/80 animate-spin" />
                  Պահանջվող ժամանակաձևը՝
                </span>
                <span className="text-xs font-black text-slate-700 text-center select-none mt-1">
                  {currentShot.tenseArm}
                </span>
                <span className="text-[10px] font-mono font-black text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full mt-1">
                  {currentShot.tense}
                </span>
              </div>

              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 mb-4 text-center">
                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block mb-1">իսպաներեն նախադասություն</span>
                <div className="text-lg font-black text-slate-800">
                  {currentShot.subject} <span className="text-emerald-600 underline">({currentShot.verb})</span> {currentShot.timeIndicator}
                </div>
              </div>
            </div>

            {/* Display explanations */}
            <div>
              <p className={`p-3 rounded-xl border text-xs leading-relaxed text-center ${
                selectedOpt !== null 
                  ? selectedOpt === currentShot.correctIdx 
                    ? 'bg-green-50 border-green-300 text-green-950 font-bold' 
                    : 'bg-red-50 border-red-300 text-red-950'
                  : 'bg-amber-50 border-amber-200 text-slate-700'
              }`}>
                {scoreMessage}
              </p>

              {selectedOpt !== null && (
                <div className="mt-2 text-center text-[11px] font-bold text-slate-500 italic bg-slate-50 p-2 rounded-lg">
                  💡 {currentShot.explanation}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* Final Soccer Score Card */
        <div className="bg-white p-8 rounded-3xl border-4 border-emerald-400 text-center shadow-lg relative">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h3 className="text-2xl font-black text-slate-900">Խաղն Ավարտվեց</h3>
          
          <div className="my-6 max-w-sm mx-auto p-5 bg-emerald-50 rounded-2xl border-2 border-emerald-300">
            <h4 className="font-black text-xs uppercase tracking-widest text-emerald-800 mb-2">Վերջնական Արդյունք</h4>
            <div className="flex justify-between items-center text-lg font-black px-6">
              <span className="text-red-600">ԳՈՌ՝ {p1Goals} ⚽️</span>
              <span className="text-slate-400">vs</span>
              <span className="text-blue-600">ԳԱՅԱՆԵ՝ {p2Goals} ⚽️</span>
            </div>
            
            <div className="h-px bg-emerald-200 my-3"></div>

            <p className="text-sm font-black text-emerald-950">
              {p1Goals === p2Goals ? "🤝 Ոչ-ոքի! Դուք երկուսդ էլ չեմպիոններ եք:" :
               p1Goals > p2Goals ? "🏆 ԳՈՌԸ ՀԱՂԹԵՑ!" : "🏆 ԳԱՅԱՆԵՆ ՀԱՂԹԵՑ!"}
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={restartGame}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-6 py-3 rounded-xl transition flex items-center gap-2 shadow"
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
