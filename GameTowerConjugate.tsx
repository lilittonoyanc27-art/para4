import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Star, Heart, Flame } from 'lucide-react';

interface GameTowerConjugateProps {
  onBackToMenu: () => void;
}

interface TowerTask {
  subject: string;
  verb: string;
  tense: 'indefinido' | 'imperfecto' | 'perfecto';
  options: string[];
  correctIdx: number;
  sentence?: string;
  translation?: string;
}

const TOWER_TASKS: TowerTask[] = [
  { 
    subject: "Nosotros (hablar)", 
    verb: "hablar", 
    tense: "imperfecto", 
    options: ["hablábamos", "hablamos", "hablaron"], 
    correctIdx: 0,
    sentence: "Nosotros __________ español cada tarde para practicar.",
    translation: "Մենք ամեն կեսօր խոսում էինք իսպաներեն՝ վարժվելու համար:"
  },
  { 
    subject: "Yo (comer)", 
    verb: "comer", 
    tense: "indefinido", 
    options: ["comió", "comí", "como"], 
    correctIdx: 1,
    sentence: "Ayer yo __________ una paella deliciosa en el restaurante.",
    translation: "Երեկ ես ռեստորանում համեղ պաելյա կերա:"
  },
  { 
    subject: "Tú (vivir)", 
    verb: "vivir", 
    tense: "perfecto", 
    options: ["has vivido", "habías vivido", "viviste"], 
    correctIdx: 0,
    sentence: "¿Tú __________ en Madrid alguna vez?",
    translation: "Երբևէ ապրե՞լ ես Մադրիդում:"
  },
  { 
    subject: "Ellos (escribir)", 
    verb: "escribir", 
    tense: "indefinido", 
    options: ["escribían", "escribieron", "escribieron "], 
    correctIdx: 1,
    sentence: "Ellos __________ una carta importante ayer por la tarde.",
    translation: "Նրանք երեկ կեսօրից հետո կարևոր նամակ գրեցին:"
  },
  { 
    subject: "Ella (bailar)", 
    verb: "bailar", 
    tense: "imperfecto", 
    options: ["bailó", "bailaba", "baile"], 
    correctIdx: 1,
    sentence: "Ella __________ alegremente en las fiestas de su pueblo.",
    translation: "Նա ուրախ պարում էր իր գյուղի տոների ժամանակ:"
  },
  { 
    subject: "Vosotros (beber)", 
    verb: "beber", 
    tense: "perfecto", 
    options: ["habéis bebido", "bebisteis", "bebieron"], 
    correctIdx: 0,
    sentence: "Vosotros __________ agua fría hoy porque hace calor.",
    translation: "Դուք այսօր սառը ջուր եք խմել, որովհետև շոգ է:"
  },
  { 
    subject: "Él (correr)", 
    verb: "correr", 
    tense: "indefinido", 
    options: ["corrió", "corría", "corrieron"], 
    correctIdx: 0,
    sentence: "Él __________ cinco kilómetros el sábado pasado.",
    translation: "Անցած շաբաթ օրը նա վազեց հինգ կիլոմետր:"
  },
  { 
    subject: "Tú (cantar)", 
    verb: "cantar", 
    tense: "imperfecto", 
    options: ["cantaste", "cantabas", "has cantado"], 
    correctIdx: 1,
    sentence: "Tú __________ muy bien cuando eras joven.",
    translation: "Դու շատ լավ էիր երգում, երբ երիտասարդ էիր:"
  },
  { 
    subject: "Ellas (jugar)", 
    verb: "jugar", 
    tense: "perfecto", 
    options: ["han jugado", "jugaban", "jugaron"], 
    correctIdx: 0,
    sentence: "Ellas __________ al tenis con sus amigos esta semana.",
    translation: "Նրանք այս շաբաթ թենիս են խաղացել իրենց ընկերների հետ:"
  },
  { 
    subject: "Yo (estudiar)", 
    verb: "estudiar", 
    tense: "indefinido", 
    options: ["estudié", "estudiaba", "estudiado"], 
    correctIdx: 0,
    sentence: "Yo __________ mucho para el examen de español.",
    translation: "Ես շատ սովորեցի իսպաներենի քննության համար:"
  },
];

export function GameTowerConjugate({ onBackToMenu }: GameTowerConjugateProps) {
  const [p1Blocks, setP1Blocks] = useState<string[]>([]);
  const [p2Blocks, setP2Blocks] = useState<string[]>([]);
  const [currentTaskIdx, setCurrentTaskIdx] = useState(0);
  const [turn, setTurn] = useState<'p1' | 'p2'>('p1');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [gameFinished, setGameFinished] = useState(false);

  const currentTask = TOWER_TASKS[currentTaskIdx];

  const handleOptionClick = (idx: number) => {
    if (feedback !== null || gameFinished) return;

    const correct = idx === currentTask.correctIdx;
    setIsCorrect(correct);

    if (correct) {
      setFeedback("🎉 ՃԻՇՏ Է! Դուք ավելացրիք 1 հարկ ձեր աշտարակին:");
      const blockName = `${currentTask.subject} ➔ ${currentTask.options[idx]}`;
      if (turn === 'p1') {
        setP1Blocks(prev => [...prev, blockName]);
      } else {
        setP2Blocks(prev => [...prev, blockName]);
      }
    } else {
      setFeedback(`❌ ՈՉ ՃԻՇՏ... Ճիշտ ձևն էր՝ "${currentTask.options[currentTask.correctIdx]}"`);
    }

    // Wait and progress
    setTimeout(() => {
      setFeedback(null);
      setIsCorrect(null);
      
      const nextTaskIdx = (currentTaskIdx + 1) % TOWER_TASKS.length;
      setCurrentTaskIdx(nextTaskIdx);

      // Toggle turn
      const nextPlayer = turn === 'p1' ? 'p2' : 'p1';
      setTurn(nextPlayer);

      // Check win condition (e.g. first to 4 stories wins, or when 10 rounds are finished)
      if (p1Blocks.length >= 4 || p2Blocks.length >= 4 || (currentTaskIdx === TOWER_TASKS.length - 1 && nextTaskIdx === 0)) {
        setGameFinished(true);
      }
    }, 2200);
  };

  const initGame = () => {
    setP1Blocks([]);
    setP2Blocks([]);
    setCurrentTaskIdx(0);
    setTurn('p1');
    setFeedback(null);
    setIsCorrect(null);
    setGameFinished(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-[#E8F5E9] rounded-3xl border-4 border-[#4CAF50] shadow-xl overflow-hidden relative">
      <div className="flex justify-between items-center mb-4 border-b-2 border-green-200 pb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-green-800 tracking-tight flex items-center gap-2">
            🏗️ 6. Բայական Աշտարակ (Torre Imperfecta)
          </h2>
          <p className="text-xs text-green-700 font-bold">2 Խաղացող • Stack colored blocks and build your Conjugation Tower!</p>
        </div>
        <button 
          onClick={onBackToMenu}
          className="bg-green-100 hover:bg-green-200 text-green-800 border-2 border-green-300 font-bold px-3 py-1.5 rounded-xl text-xs transition duration-150"
        >
          Դեպի Մենյու
        </button>
      </div>

      {!gameFinished ? (
        <div className="grid grid-cols-12 gap-5">
          
          {/* LEFT: Game Screen */}
          <div className="col-span-12 md:col-span-7 bg-white p-5 rounded-3xl border-3 border-green-200 flex flex-col justify-between min-h-[380px]">
            <div>
              {/* Turn indicator banner */}
              <div className={`p-2.5 rounded-2xl text-center font-black text-sm mb-4 transition-all duration-300 ${
                turn === 'p1' ? 'bg-red-500 text-white' : 'bg-blue-500 text-white'
              }`}>
                {turn === 'p1' ? '👦🏻 ԳՈՌԻ հերթն է' : '👧🏻 ԳԱՅԱՆԵԻ հերթն է'} • Կառուցի՛ր քո աշտարակը
              </div>

              {/* Task area */}
              <div className="text-center my-4">
                <span className="bg-[#FFF3E0] text-[#EF6C00] font-black tracking-widest text-[9px] uppercase px-3 py-1 rounded-full border border-[#FFF3E0]">
                  անցյալ ժամանակաձև՝ {currentTask.tense.toUpperCase()}
                </span>
                <h3 className="text-2xl font-black text-slate-800 mt-2.5 mb-1.5">
                  {currentTask.subject}
                </h3>
                <p className="text-xs text-slate-500 font-bold">Ո՞րն է բայի ճիշտ conjugation-ը:</p>

                {currentTask.sentence && (
                  <div className="bg-emerald-50 border border-emerald-150 rounded-2xl p-3 max-w-md mx-auto my-3 text-center shadow-sm">
                    <p className="text-sm font-bold text-slate-700 italic font-mono">
                      "{currentTask.sentence}"
                    </p>
                    {currentTask.translation && (
                      <p className="text-xs text-emerald-800 font-extrabold mt-1">
                        ({currentTask.translation})
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Answer Feedbacks overlay */}
            <div className="h-10 text-center flex items-center justify-center font-extrabold text-sm relative">
              <AnimatePresence mode="wait">
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`p-2 rounded-xl text-xs ${
                      isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {feedback}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Answer Options */}
            <div className="grid grid-cols-1 gap-2.5 mt-2">
              {currentTask.options.map((opt, i) => (
                <button
                  key={i}
                  disabled={feedback !== null}
                  onClick={() => handleOptionClick(i)}
                  className={`p-3.5 rounded-2xl border-2 font-black transition-all text-sm flex items-center justify-between ${
                    feedback !== null
                      ? i === currentTask.correctIdx
                        ? 'bg-green-100 border-green-500 text-green-800'
                        : 'bg-slate-100 border-transparent text-slate-400'
                      : 'bg-[#F1F8E9] border-dashed border-[#4CAF50] text-[#2E7D32] hover:bg-[#E8F5E9] hover:border-solid hover:scale-[1.01]'
                  }`}
                >
                  <span>{opt}</span>
                  <span className="text-xs opacity-60">🧱 Դնել բլոկը</span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Stacking Visual Workspace */}
          <div className="col-span-12 md:col-span-5 bg-gradient-to-b from-sky-100 to-indigo-50 p-4 rounded-3xl border-3 border-indigo-200 flex flex-col justify-between h-[380px] relative">
            <span className="absolute top-2 right-2 text-[9px] bg-indigo-500 text-white font-black px-2 py-0.5 rounded-full">
              4 🧱 = ՀԱՂԹԱՆԱԿ
            </span>
            
            {/* Split Tower Building Areas */}
            <div className="grid grid-cols-2 gap-4 flex-1 items-end overflow-hidden pb-2 select-none h-[300px]">
              
              {/* Gor's Tower */}
              <div className="flex flex-col justify-end items-center h-full relative border-r border-[#1E88E5]/20">
                <div className="text-[10px] font-black text-red-600 bg-red-100 px-2 py-0.5 rounded-full mb-1">
                  Գոռ ({p1Blocks.length})
                </div>
                {/* Visual Blocks */}
                <div className="flex flex-col-reverse gap-1 items-stretch w-24">
                  {p1Blocks.map((blk, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0, y: -200 }}
                      animate={{ scale: 1, y: 0 }}
                      className="bg-red-500 border-b-4 border-red-700 text-white text-[8px] font-black p-1 rounded-sm text-center shadow-lg leading-tight h-10 flex items-center justify-center overflow-hidden"
                    >
                      {blk}
                    </motion.div>
                  ))}
                  {/* Base floor */}
                  <div className="h-3 bg-red-800 rounded-sm w-full border-b-2 border-red-950 flex items-center justify-center text-[7px] text-white/50 font-black">
                     ՀԻՄՔ
                  </div>
                </div>
              </div>

              {/* Gayane's Tower */}
              <div className="flex flex-col justify-end items-center h-full relative">
                <div className="text-[10px] font-black text-[#1E88E5] bg-blue-100 px-2 py-0.5 rounded-full mb-1">
                  Գայանե ({p2Blocks.length})
                </div>
                {/* Visual Blocks */}
                <div className="flex flex-col-reverse gap-1 items-stretch w-24">
                  {p2Blocks.map((blk, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ scale: 0, y: -200 }}
                      animate={{ scale: 1, y: 0 }}
                      className="bg-[#1E88E5] border-b-4 border-blue-800 text-white text-[8px] font-black p-1 rounded-sm text-center shadow-lg leading-tight h-10 flex items-center justify-center overflow-hidden"
                    >
                      {blk}
                    </motion.div>
                  ))}
                  {/* Base floor */}
                  <div className="h-3 bg-blue-900 rounded-sm w-full border-b-2 border-blue-950 flex items-center justify-center text-[7px] text-white/50 font-black">
                    ՀԻՄՔ
                  </div>
                </div>
              </div>

            </div>

            <p className="text-[9px] text-[#2E7D32] bg-white border border-green-200 rounded-lg p-1 text-center font-bold">
              Հերթով պատասխանե՛ք բայական հարցերին՝ կառուցելու աշտարակի հարկերը:
            </p>
          </div>

        </div>
      ) : (
        /* Winner screen */
        <div className="bg-white p-8 rounded-3xl border-4 border-[#4CAF50] text-center shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)]">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-bounce" />
          <h3 className="text-2xl font-black text-slate-800">Աշտարակը Պատրաստ է!</h3>
          <p className="text-xs text-slate-500 font-bold">Կառուցվել է շատ ամուր բայական պատնեշ</p>

          <div className="my-6 max-w-sm mx-auto p-5 bg-green-50 rounded-2xl border-2 border-green-300">
            <h4 className="font-extrabold text-[#2E7D32] text-xs uppercase tracking-wider mb-2">Աշտարակի բարձրությունները</h4>
            <div className="flex justify-between items-center text-lg font-black px-6">
              <span className="text-red-500">ԳՈՌ՝ {p1Blocks.length} Հարկ 🧱</span>
              <span className="text-slate-400">vs</span>
              <span className="text-blue-500">ԳԱՅԱՆԵ՝ {p2Blocks.length} Հարկ 🧱</span>
            </div>

            <div className="h-px bg-green-200 my-3"></div>

            <p className="text-sm font-black text-green-950">
              {p1Blocks.length === p2Blocks.length ? "🤝 Ոչ-ոքի! Դուք երկուսդ էլ կառուցեցիք հավասարաչափ հարկեր:" :
               p1Blocks.length > p2Blocks.length ? "🏆 ԳՈՌԸ ՀԱՂԹԵՑ՝ ԿԱՌՈՒՑԵԼՈՎ ԱՎԵԼԻ ԲԱՐՁՐ ԱՇՏԱՐԱԿ!" : "🏆 ԳԱՅԱՆԵՆ ՀԱՂԹԵՑ՝ ԿԱՌՈՒՑԵԼՈՎ ԱՎԵԼԻ ԲԱՐՁՐ ԱՇՏԱՐԱԿ!"}
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={initGame}
              className="bg-green-500 hover:bg-green-600 text-white font-black px-6 py-3 rounded-xl transition flex items-center gap-2 shadow"
            >
              <RefreshCw className="w-4 h-4" /> Կառուցել Նորից
            </button>
            <button
              onClick={onBackToMenu}
              className="bg-slate-700 hover:bg-slate-800 text-white font-black px-6 py-3 rounded-xl transition shadow"
            >
              Դեպի Մենյու
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
