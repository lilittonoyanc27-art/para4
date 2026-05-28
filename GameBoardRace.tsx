import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Star, Compass, Play, ArrowRight, CornerDownRight } from 'lucide-react';

interface GameBoardRaceProps {
  onBackToMenu: () => void;
}

interface TileQuestion {
  prompt: string;
  options: string[];
  correctIdx: number;
  explanation: string;
}

const BOARD_QUESTIONS: TileQuestion[] = [
  {
    prompt: "Ո՞ր բառն է ցույց տալիս Pretérito Indefinido-ի կոնկրետ ժամանակը։",
    options: ["Siempre (Միշտ)", "Ayer (Երեկ)", "Mañana (Վաղը)"],
    correctIdx: 1,
    explanation: "«Ayer»֊ը (երեկ) ցույց է տալիս ավարտված անցյալ ժամանակ:"
  },
  {
    prompt: "Ի՞նչ է թարգմանվում «Yo cantaba» արտահայտությունը։",
    options: ["Ես երգեցի", "Ես երգում էի", "Ես կերգեմ"],
    correctIdx: 1,
    explanation: "«Cantaba»-ն Imperfecto է՝ ցույց է տալիս երկարատև սովորություն կամ ընթացք:"
  },
  {
    prompt: "Լրացրո՛ւ բաց թողածը․ «El año pasado ella ___ (ir) a París»:",
    options: ["fue", "iba", "ha ido"],
    correctIdx: 0,
    explanation: "Կոնկրետ անցյալ փաստ է (անցյալ տարի), ուստի «fue» (Indefinido):"
  },
  {
    prompt: "Ո՞րն է Pretérito Perfecto-ի օժանդակ բայը «yo» դեմքի համար։",
    options: ["he", "has", "ha"],
    correctIdx: 0,
    explanation: "Perfecto-ի համար օգտագործում ենք haber բայը: Yo he comido."
  },
  {
    prompt: "Ի՞նչ է նշանակում «hace dos días»:",
    options: ["երկու տարի առաջ", "երկու օր առաջ", "երկու ժամից"],
    correctIdx: 1,
    explanation: "«Hace dos días» նշանակում է երկու օր առաջ:"
  },
  {
    prompt: "«Pretérito Imperfecto»-ն օգտագործվում է, երբ՝",
    options: ["Նկարագրում ենք անցյալի ֆոնը, եղանակը, տարիքը", "Գործողությունը կատարվել է հենց նոր", "Գործողությունը սահմանափակված է հստակ ժամկետով"],
    correctIdx: 0,
    explanation: "Անցյալի նկարագրությունների, եղանակի ու տարիքի համար միշտ Imperfecto է:"
  },
  {
    prompt: "Ինչպե՞ս կլինի «կերավ» (comer) Indefinido-ով (III դեմք, նա)։",
    options: ["comía", "comió", "ha comido"],
    correctIdx: 1,
    explanation: "Él/Ella comió (նա կերավ՝ ավարտված անցյալ):"
  },
  {
    prompt: "Ո՞ր ժամանակաձևն է օգտագործվում «Esta mañana» (այս առավոտ) բառի հետ։",
    options: ["Pretérito Perfecto", "Pretérito Indefinido", "Pretérito Imperfecto"],
    correctIdx: 0,
    explanation: "Այսօրվա ժամանակահատվածն է, օգտագործվում է հարակատարը (Perfecto):"
  },
  {
    prompt: "«Nosotros vivíamos» նշանակում է՝",
    options: ["Մենք ապրեցինք", "Մենք ապրում էինք", "Մենք կապրենք"],
    correctIdx: 1,
    explanation: "«Vivíamos»-ը Pretérito Imperfecto է (ապրում էինք):"
  },
  {
    prompt: "Ինչպե՞ս կլինի «ser» (լինել) բայի III դեմքի հոգնակի ձևը Pretérito Imperfecto-ում:",
    options: ["fueron", "eran", "han sido"],
    correctIdx: 1,
    explanation: "«Ser» բայի Imperfecto-ն անկանոն է՝ era, eras, era, éramos, erais, eran:"
  },
  {
    prompt: "Ո՞րն է «escribir» բայի անկանոն Participio (դերբայ) ձևը Pretérito Perfecto-ի համար:",
    options: ["escrito", "escribido", "escribiendo"],
    correctIdx: 0,
    explanation: "«Escribir» բայի դերբայը անկանոն է՝ escrito: Yo he escrito."
  },
  {
    prompt: "Ինչպե՞ս կլինի «hacer» (անել) բայի «yo» ձևը Pretérito Indefinido-ում:",
    options: ["hacía", "hice", "he hecho"],
    correctIdx: 1,
    explanation: "«Hacer» բայի Indefinido-ի yo դեմքն է՝ hice:"
  },
  {
    prompt: "Ո՞րն է «ir» (գնալ) և «ser» (լինել) բայերի Pretérito Indefinido-ի «tú» ձևը:",
    options: ["ibas", "fuiste", "has ido"],
    correctIdx: 1,
    explanation: "«Ir» և «ser» բայերը Indefinido-ում ունեն նույն խոնարհումը, tú դեմքը՝ fuiste:"
  },
  {
    prompt: "Ի՞նչ է նշանակում «Yo he terminado» արտահայտությունը:",
    options: ["Ես ավարտում էի", "Ես ավարտել եմ", "Ես ավարտեցի (վաղուց)"],
    correctIdx: 1,
    explanation: "«He terminado»-ն Pretérito Perfecto է՝ ցույց է տալիս արդեն ավարտված գործողություն, որը կապված է ներկայի հետ:"
  },
  {
    prompt: "Լրացրո՛ւ նախադասությունը․ «Cuando yo ___ (ser) niño, jugaba mucho»:",
    options: ["fui", "era", "he sido"],
    correctIdx: 1,
    explanation: "Մանկության տարիքի կամ անցյալի երկարատև վիճակների նկարագրության համար օգտագործվում է Imperfecto («era»):"
  },
  {
    prompt: "Ի՞նչ է նշանակում «Anoche» (անցած գիշեր) բառը և ո՞ր ժամանակաձևի ազդակ է այն:",
    options: ["Այս գիշեր (Perfecto)", "Անցած գիշեր (Indefinido)", "Միշտ (Imperfecto)"],
    correctIdx: 1,
    explanation: "«Anoche»-ն նշանակում է անցած գիշեր և հստակ ավարտված անցյալ ժամանակ է (Indefinido):"
  },
  {
    prompt: "«Nosotros hemos hablado» արտահայտությունը թարգմանվում է որպես՝",
    options: ["Մենք խոսել ենք", "Մենք խոսում էինք", "Մենք խոսեցինք"],
    correctIdx: 0,
    explanation: "«Hemos hablado»-ն Pretérito Perfecto է՝ Մենք խոսել ենք:"
  },
  {
    prompt: "Ինչպե՞ս կլինի «tener» (ունենալ) բայի «ellos» դեմքի ձևը Pretérito Indefinido-ում:",
    options: ["tenían", "tuvieron", "han tenido"],
    correctIdx: 1,
    explanation: "«Tener»-ի Indefinido-ն անկանոն է՝ ellos tuvieron (նրանք ունեցան)։"
  },
  {
    prompt: "Ո՞ր բայերն են ամբողջությամբ անկանոն Pretérito Imperfecto-ում:",
    options: ["ser, ir, ver", "hablar, comer, vivir", "hacer, tener, querer"],
    correctIdx: 0,
    explanation: "Pretérito Imperfecto-ում կա ընդամենը 3 անկանոն բայ՝ ser, ir, ver:"
  },
  {
    prompt: "Լրացրո՛ւ բաց թողածը․ «Todavía no ___ (ver, yo) esa película»:",
    options: ["vi", "he visto", "veía"],
    correctIdx: 1,
    explanation: "«Todavía no» (դեռ ոչ) ազդակի հետ միշտ օգտագործվում է Pretérito Perfecto («he visto»):"
  },
  {
    prompt: "Ինչպե՞ս կլինի «decir» (ասել) բայի Participio (դերբայ) ձևը:",
    options: ["decido", "dicho", "diciendo"],
    correctIdx: 1,
    explanation: "«Decir» բայի դերբայը անկանոն է՝ dicho: Yo he dicho (ես ասել եմ):"
  },
  {
    prompt: "Ո՞րն է Pretérito Indefinido-ի ճիշտ վերջավորությունը -ar խմբի բայերի համար «nosotros» դեմքում:",
    options: ["-amos", "-ábamos", "-asteis"],
    correctIdx: 0,
    explanation: "-ar խմբի բայերի համար Indefinido-ում և Presente-ում nosotros ձևը նույնն է՝ -amos (օրինակ՝ cantamos):"
  },
  {
    prompt: "Լրացրո՛ւ նախադասությունը․ «De repente, ___ (empezar) a llover»:",
    options: ["empezaba", "empezó", "ha empezado"],
    correctIdx: 1,
    explanation: "«De repente» (հանկարծ) բառը ցույց է տալիս կտրուկ, ավարտված գործողություն անցյալում՝ Indefinido («empezó»):"
  },
  {
    prompt: "Ի՞նչ է նշանակում «Frecuentemente» հաճախականության բառը և ո՞ր ժամանակաձևի հետ է այն սովորաբար ասոցացվում:",
    options: ["Հազվադեպ (Indefinido)", "Հաճախակի (Imperfecto)", "Հենց նոր (Perfecto)"],
    correctIdx: 1,
    explanation: "«Frecuentemente» նշանակում է հաճախակի, ինչը մատնանշում է անցյալում կրկնվող սովորություն (Imperfecto):"
  }
];

const getShuffledIndices = (len: number) => {
  const arr = Array.from({ length: len }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
  }
  return arr;
};

export function GameBoardRace({ onBackToMenu }: GameBoardRaceProps) {
  const [p1Pos, setP1Pos] = useState(0); // 0 to 9 (Win)
  const [p2Pos, setP2Pos] = useState(0);
  const [turn, setTurn] = useState<'p1' | 'p2'>('p1');
  const [diceRoll, setDiceRoll] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState<TileQuestion | null>(null);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [winner, setWinner] = useState<string | null>(null);
  
  // High-performance queue of unused question indices to guarantee no duplicates
  const [unusedQuestions, setUnusedQuestions] = useState<number[]>(() => 
    getShuffledIndices(BOARD_QUESTIONS.length)
  );

  const rollDice = () => {
    if (isRolling || currentQuestion || winner) return;
    setIsRolling(true);
    setDiceRoll(null);

    // Roll dice simulation 3D feel rotation
    setTimeout(() => {
      const rolled = Math.floor(Math.random() * 3) + 1; // 1, 2, or 3
      setDiceRoll(rolled);
      setIsRolling(false);
      
      // Determine new landing position
      const currentPos = turn === 'p1' ? p1Pos : p2Pos;
      const nextPos = Math.min(9, currentPos + rolled);
      
      // Setup educational challenge for landing tile
      if (nextPos === 9) {
        // Reached end! Final question or direct win
        if (turn === 'p1') {
          setP1Pos(9);
          setWinner("ԳՈՌ (ԿԱՐՄԻՐ ԴՐԱԳՈՆ)");
        } else {
          setP2Pos(9);
          setWinner("ԳԱՅԱՆԵ (ԿԱՊՈՒՅՏ ԱՐԾԻՎ)");
        }
      } else {
        // Pull a question from the unused questions pool to guarantee NO repeats
        setUnusedQuestions(prev => {
          let pool = [...prev];
          if (pool.length === 0) {
            pool = getShuffledIndices(BOARD_QUESTIONS.length);
          }
          const nextQIdx = pool.pop()!;
          setCurrentQuestion(BOARD_QUESTIONS[nextQIdx]);
          return pool;
        });
      }
    }, 1200);
  };

  const handleOptionSelect = (optionIdx: number) => {
    if (!currentQuestion || selectedOpt !== null) return;
    setSelectedOpt(optionIdx);

    const isCorrect = optionIdx === currentQuestion.correctIdx;
    setAnsweredCorrectly(isCorrect);

    if (isCorrect) {
      setFeedbackMsg(`🎉 ՃԻՇՏ Է: Շարժվում ես առաջ ${diceRoll} քայլով: ${currentQuestion.explanation}`);
      // Advance position
      if (turn === 'p1') {
        setP1Pos(prev => Math.min(9, prev + (diceRoll || 1)));
      } else {
        setP2Pos(prev => Math.min(9, prev + (diceRoll || 1)));
      }
    } else {
      setFeedbackMsg(`😢 ՍԽԱԼ: Հետ ես գնում 1 քայլով: Ճիշտ պատասխանն էր՝ ${currentQuestion.options[currentQuestion.correctIdx]}. ${currentQuestion.explanation}`);
      // Stay or push back 1
      if (turn === 'p1') {
        setP1Pos(prev => Math.max(0, prev - 1));
      } else {
        setP2Pos(prev => Math.max(0, prev - 1));
      }
    }
  };

  const nextTurn = () => {
    setCurrentQuestion(null);
    setSelectedOpt(null);
    setAnsweredCorrectly(null);
    setFeedbackMsg("");
    setDiceRoll(null);

    // Check if score caused a win
    if (p1Pos >= 9) {
      setWinner("ԳՈՌ (ԿԱՐՄԻՐ ԴՐԱԳՈՆ)");
    } else if (p2Pos >= 9) {
      setWinner("ԳԱՅԱՆԵ (ԿԱՊՈՒՅՏ ԱՐԾԻՎ)");
    } else {
      setTurn(turn === 'p1' ? 'p2' : 'p1');
    }
  };

  const restartGame = () => {
    setP1Pos(0);
    setP2Pos(0);
    setTurn('p1');
    setDiceRoll(null);
    setIsRolling(false);
    setCurrentQuestion(null);
    setSelectedOpt(null);
    setAnsweredCorrectly(null);
    setFeedbackMsg("");
    setWinner(null);
    setUnusedQuestions(getShuffledIndices(BOARD_QUESTIONS.length));
  };

  // Generate 3D grid layout coordinates for nice isometric representation
  const tilesCoordinates = [
    { x: 5, y: 75, angle: 5 },
    { x: 15, y: 60, angle: -5 },
    { x: 28, y: 48, angle: 8 },
    { x: 42, y: 60, angle: -8 },
    { x: 55, y: 72, angle: 3 },
    { x: 68, y: 55, angle: -4 },
    { x: 74, y: 35, angle: 10 },
    { x: 62, y: 22, angle: -5 },
    { x: 45, y: 15, angle: 6 },
    { x: 25, y: 20, angle: 0 }, // portal end
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-6 bg-amber-50 rounded-3xl border-4 border-amber-400 shadow-xl overflow-hidden relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 border-b-2 border-amber-200 pb-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-amber-800 tracking-tight flex items-center gap-2">
            <Compass className="w-7 h-7 text-amber-500 animate-spin" />
            2. Ժամանակի 3D Արշավ (Race Game)
          </h2>
          <p className="text-xs text-amber-700 font-bold">2 Խաղացող • Գլորի՛ր զառը, անցի՛ր անցյալի դասերը և հասիր Պորտալին</p>
        </div>
        <button 
          onClick={onBackToMenu}
          className="bg-amber-100 hover:bg-amber-200 text-amber-800 border-2 border-amber-300 font-bold px-3 py-1.5 rounded-xl text-xs transition duration-150"
        >
          Դեպի Մենյու
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT COLUMN: 3D PORTAL BOARD MAP */}
        <div className="lg:col-span-7 bg-emerald-950 p-4 rounded-2xl border-4 border-emerald-800 shadow-inner h-[280px] sm:h-[350px] relative overflow-hidden perspective-800">
          {/* Depth floor styling */}
          <div className="absolute inset-0 bg-radial-gradient from-emerald-900 to-emerald-950 opacity-90"></div>
          
          {/* Grid lines pseudo 3D */}
          <div className="absolute inset-px border border-white/5 rounded-xl pointer-events-none transform rotateX-[30deg]"></div>

          {/* Time Portal (Tile 9) Indicator */}
          <div className="absolute top-[20px] left-[25%] -translate-x-1/2 flex flex-col items-center z-10">
            <div className="w-14 h-14 bg-indigo-500 rounded-full flex items-center justify-center animate-ping absolute opacity-20"></div>
            <div className="w-12 h-12 bg-indigo-600 rounded-full border-3 border-cyan-300 flex items-center justify-center shadow-lg relative z-10 animate-spin duration-3000">
              <span className="text-xl">🌀</span>
            </div>
            <span className="text-[10px] font-black text-cyan-300 bg-slate-900 px-1.5 py-0.5 rounded border border-cyan-500/30 mt-1 uppercase">
              Պորտալ
            </span>
          </div>

          {/* Board Tiles render */}
          {tilesCoordinates.map((coord, idx) => {
            const isP1Here = p1Pos === idx;
            const isP2Here = p2Pos === idx;
            
            let bgTile = "bg-amber-200 border-amber-400 text-amber-900";
            if (idx === 0) bgTile = "bg-green-400 border-green-600 text-white font-black";
            if (idx === 9) bgTile = "bg-cyan-400 border-cyan-600 text-white";

            return (
              <div
                key={idx}
                className={`absolute w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center border-b-4 text-xs font-black shadow-md transition-all duration-300`}
                style={{
                  left: `${coord.x}%`,
                  bottom: `${coord.y}%`,
                  transform: `rotate(${coord.angle}deg)`,
                  backgroundColor: idx === 0 ? '#10B981' : idx === 9 ? '#06B6D4' : idx % 2 === 0 ? '#FEF3C7' : '#FDE68A',
                  borderColor: idx === 0 ? '#047857' : idx === 9 ? '#0891B2' : '#F59E0B',
                }}
              >
                {/* Tile Number */}
                <span className="text-xs text-amber-800">{idx === 0 ? 'START' : idx === 9 ? '🌀' : idx}</span>

                {/* Tokens overlay */}
                <div className="absolute -top-3 flex gap-1 justify-center w-full z-20">
                  {isP1Here && (
                    <motion.div 
                      layoutId="p1Token"
                      className="w-6 h-6 bg-red-500 border border-white rounded-full flex items-center justify-center text-xs shadow-md"
                      title="Gor (Player 1)"
                    >
                      🐉
                    </motion.div>
                  )}
                  {isP2Here && (
                    <motion.div 
                      layoutId="p2Token"
                      className="w-6 h-6 bg-blue-500 border border-white rounded-full flex items-center justify-center text-xs shadow-md"
                      title="Gayane (Player 2)"
                    >
                      🦅
                    </motion.div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: ACTION AND QUESTIONS PANEL */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-white p-5 rounded-2xl border-4 border-amber-200 shadow-md">
          {winner ? (
            /* Winner Screen */
            <div className="text-center py-6 h-full flex flex-col justify-center items-center">
              <Trophy className="w-16 h-16 text-yellow-500 animate-bounce mb-3" />
              <h3 className="text-xl sm:text-2xl font-black text-amber-900">ՀԱՂԹԱՆԱ՜Կ</h3>
              <p className="text-sm text-slate-700 font-bold bg-amber-100 p-3 rounded-lg border border-amber-300 my-4">
                 Հաղթողն է՝ <span className="text-amber-800">{winner}</span>
              </p>
              <button
                onClick={restartGame}
                className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold px-6 py-2.5 rounded-xl transition shadow flex items-center gap-2 text-sm"
              >
                <RefreshCw className="w-4 h-4" /> Խաղալ Կրկին
              </button>
            </div>
          ) : !currentQuestion ? (
            /* Dice Rolling Panel */
            <div className="flex flex-col justify-between h-full py-2">
              <div className="text-center">
                <span className="text-xs font-black uppercase text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full inline-block mb-3">
                  ՀԵՐԹԱԿԱՆՈՒԹՅՈՒՆ
                </span>
                
                <div className={`p-4 rounded-xl border-2 flex items-center justify-center gap-3 mb-4 ${
                  turn === 'p1' ? 'bg-red-50 border-red-300' : 'bg-blue-50 border-blue-300'
                }`}>
                  <span className="text-3xl">{turn === 'p1' ? '👦🏻' : '👧🏻'}</span>
                  <div className="text-left">
                    <h4 className={`font-black uppercase text-sm ${turn === 'p1' ? 'text-red-700' : 'text-blue-700'}`}>
                      {turn === 'p1' ? 'ԳՈՌԻ' : 'ԳԱՅԱՆԵԻ'} ՔԱՅԼԸ
                    </h4>
                    <p className="text-[11px] text-slate-500 font-bold">Գլորի՛ր 3D զառը առաջ գնալու համար</p>
                  </div>
                </div>
              </div>

              {/* 3D Looking Dice box */}
              <div className="my-6 flex justify-center">
                <motion.div
                  animate={isRolling ? { rotate: [0, 90, 180, 270, 360, 180, 0], scale: [1, 1.2, 0.9, 1.1, 1] } : {}}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="w-20 h-20 bg-gradient-to-tr from-amber-500 to-orange-400 rounded-2xl border-4 border-white flex items-center justify-center shadow-xl text-white text-3xl font-black font-mono cursor-pointer outline-none select-none relative"
                  onClick={rollDice}
                >
                  <div className="absolute inset-1 rounded-xl border border-white/20"></div>
                  {isRolling ? "🎲" : diceRoll || "?"}
                </motion.div>
              </div>

              <button
                onClick={rollDice}
                disabled={isRolling}
                className={`w-full py-4 rounded-xl font-extrabold text-white text-sm shadow-md transition transform active:scale-95 ${
                  turn === 'p1' ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'
                }`}
              >
                {isRolling ? "Զառը գլորվում է..." : "ԳԼՈՐԵԼ ԶԱՌԸ"}
              </button>
            </div>
          ) : (
            /* Tile Challenge Question Panel */
            <div className="flex flex-col justify-between h-full">
              <div>
                <span className="text-[10px] font-black uppercase text-amber-700 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full inline-block mb-2">
                  ԺԱՄԱՆԱԿԻ ՓՈՐՁՈՒԹՅՈՒՆ 🌀
                </span>
                
                <h4 className="text-base sm:text-lg font-black text-slate-800 leading-snug mb-4">
                  {currentQuestion.prompt}
                </h4>

                <div className="space-y-2">
                  {currentQuestion.options.map((option, oIdx) => {
                    let color = "bg-white hover:bg-amber-50 border-amber-200 text-slate-700";
                    if (selectedOpt !== null) {
                      if (oIdx === currentQuestion.correctIdx) {
                        color = "bg-green-100 border-green-500 text-green-900 font-extrabold";
                      } else if (oIdx === selectedOpt) {
                        color = "bg-red-100 border-red-500 text-red-900";
                      } else {
                        color = "bg-gray-50 border-gray-100 text-gray-400 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={selectedOpt !== null}
                        onClick={() => handleOptionSelect(oIdx)}
                        className={`w-full p-2.5 rounded-xl border-2 text-left font-bold text-xs sm:text-sm shadow-xs transition duration-150 ${color}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Challenge feedback message */}
              {selectedOpt !== null && (
                <div className="mt-4">
                  <p className={`p-3 rounded-xl border text-xs leading-relaxed mb-3 ${
                    answeredCorrectly ? 'bg-green-50 border-green-300 text-green-950 font-bold' : 'bg-amber-50 border-orange-300 text-amber-950'
                  }`}>
                    {feedbackMsg}
                  </p>
                  <button
                    onClick={nextTurn}
                    className="w-full bg-slate-700 hover:bg-slate-800 text-white font-extrabold py-2 rounded-xl text-xs flex items-center justify-center gap-1 shadow"
                  >
                    Հաջորդ խաղացողի հերթը <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
