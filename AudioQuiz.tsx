import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, ChevronRight, HelpCircle, AlertCircle, CheckCircle, RotateCcw, Award, Sparkles, BookOpen } from 'lucide-react';
import { quizQuestions } from './quizData';
import { speakSpanish } from './speech';
import { Illustration } from './Illustration';

interface AudioQuizProps {
  onBackToMenu: () => void;
}

export function AudioQuiz({ onBackToMenu }: AudioQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const question = quizQuestions[currentIdx];

  // Auto speak the Spanish text when the question loads
  useEffect(() => {
    if (!quizFinished) {
      handleSpeak();
    }
  }, [currentIdx, quizFinished]);

  const handleSpeak = () => {
    setIsSpeaking(true);
    const success = speakSpanish(question.spanishSentence, 
      () => setIsSpeaking(true), 
      () => setIsSpeaking(false)
    );
    if (!success) {
      // Fallback timer if synthesis isn't active
      setTimeout(() => setIsSpeaking(false), 2500);
    }
  };

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    const correct = index === question.correctAnswerIndex;
    if (correct) {
      setScore(prev => prev + 1);
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    setSelectedAnswer(null);
    setIsAnswered(false);

    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setShowExplanation(false);
  };

  return (
    <div className="w-full relative overflow-hidden flex flex-col flex-1">
      {/* Background clouds details */}
      <div className="absolute top-4 left-4 w-12 h-6 bg-[#E8F5E9] rounded-full opacity-60 filter blur-xs animate-pulse"></div>

      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b-2 border-emerald-100 pb-3 relative z-10">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-emerald-800 tracking-tight flex items-center gap-1.5">
            <Volume2 className="w-6 h-6 text-[#4CAF50] animate-bounce" />
            Աուդիո Վիկտորինա
          </h2>
          <p className="text-[11px] text-[#2E7D32] font-bold">Լսի՛ր իսպաներեն ձայնը և ընտրի՛ր ճիշտ թարգմանությունը</p>
        </div>
        <button 
          onClick={onBackToMenu}
          className="bg-emerald-50 hover:bg-emerald-100 text-[#2E7D32] border-2 border-[#81C784] font-bold px-3 py-1.5 rounded-xl transition duration-150 shadow-sm text-xs"
        >
          Դեպի Մենյու
        </button>
      </div>

      {!quizFinished ? (
        <div className="relative z-10 flex flex-col flex-1 justify-between">
          {/* Progress and Level indicator */}
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-black text-white bg-[#81C784] px-3 py-1 rounded-full shadow-sm">
              ՀԱՐՑ {currentIdx + 1} / {quizQuestions.length}
            </span>
            <span className="text-xs font-bold text-[#EF6C00] bg-[#FFF3E0] px-2.5 py-1 rounded-full flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              ժամանակաձև՝ <span className="font-mono font-black">{question.tenseUsed}</span>
            </span>
            <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase ${
              question.difficulty === 'հեշտ' ? 'bg-green-150 text-[#2E7D32]' :
              question.difficulty === 'միջին' ? 'bg-blue-100 text-[#1E88E5]' : 'bg-red-100 text-red-700'
            }`}>
              Բարդություն՝ {question.difficulty}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-emerald-50 rounded-full h-3 mb-4 border border-[#81C784]/30 overflow-hidden">
            <div 
              className="bg-[#4CAF50] h-full rounded-full transition-all duration-300 relative"
              style={{ width: `${((currentIdx + 1) / quizQuestions.length) * 100}%` }}
            >
              <div className="absolute right-0 top-0 w-2 h-full bg-white opacity-40"></div>
            </div>
          </div>

          {/* Audio Speaker Box & Illustration Character Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-3 flex-1 min-h-0">
            {/* Mascot Character and Illustration */}
            <div className="md:col-span-12 lg:col-span-5 bg-white p-4 rounded-3xl border-3 border-[#81C784]/30 flex flex-col items-center justify-center text-center shadow-sm relative">
              <div className="absolute -top-2 -left-2 bg-[#EF6C00] text-white px-2 py-1 rounded-lg rotate-[-8deg] text-[9px] font-black shadow-md">
                ԼՍԻ՛Ր ԿԵՆԴԱՆԻՆ
              </div>
              
              <div className="relative mb-3 bg-[#E8F5E9] p-3 rounded-full border-4 border-dashed border-[#4CAF50] shadow-sm select-none cursor-pointer hover:scale-105 transition-transform" onClick={handleSpeak}>
                <Illustration seed={question.illustrationSeed} className="w-24 h-24 transform hover:scale-110 transition duration-300" />
                
                {/* Listening/Speaking Aura */}
                {isSpeaking && (
                  <span className="absolute -inset-1 rounded-full border-4 border-[#4CAF50] animate-ping opacity-70"></span>
                )}
              </div>

              {/* Text indicator for kid */}
              <button 
                onClick={handleSpeak}
                className={`w-full py-2.5 px-4 rounded-2xl font-extrabold text-white text-sm transition duration-150 transform active:scale-95 shadow-md flex items-center justify-center gap-2 ${
                  isSpeaking 
                    ? 'bg-rose-500 hover:bg-rose-600 animate-pulse' 
                    : 'bg-[#4CAF50] hover:bg-[#388E3C]'
                }`}
              >
                <Volume2 className={`w-5 h-5 ${isSpeaking ? 'animate-bounce' : ''}`} />
                {isSpeaking ? "Լսում ենք... 🔉" : "Նվագարկել Ձայնը"}
              </button>
              
              <p className="mt-2 text-[10px] text-slate-400 italic">
                * Սեղմե՛ք կենդանու վրա նվագարկելու համար
              </p>
            </div>

            {/* Questions panel */}
            <div className="md:col-span-12 lg:col-span-7 flex flex-col justify-between gap-3">
              {/* Spanish Text Card */}
              <div className="bg-[#E8F5E9] p-4 rounded-3xl border-2 border-[#81C784] shadow-inner relative">
                <h4 className="text-[10px] font-black uppercase text-[#2E7D32] mb-1 tracking-wider">Իսպաներեն Խոսք</h4>
                <div className="text-lg sm:text-xl font-black text-slate-800 font-serif leading-snug tracking-wider">
                  {question.spanishSentence}
                </div>
              </div>

              {/* Answers */}
              <div className="space-y-2 flex-grow">
                <h4 className="text-[10px] font-black uppercase text-[#2E7D32] tracking-wider mb-1">Ընտրի՛ր ճիշտ տարբերակը՝</h4>
                {question.translationOptions.map((option, idx) => {
                  const isCorrect = idx === question.correctAnswerIndex;
                  const isThisSelected = idx === selectedAnswer;
                  
                  let btnStyle = "bg-[#F1F8E9] hover:bg-[#E8F5E9] text-[#2E7D32] border-transparent hover:border-[#4CAF50]";
                  let icon = <HelpCircle className="w-4 h-4 text-[#81C784] shrink-0" />;

                  if (isAnswered) {
                    if (isCorrect) {
                      btnStyle = "bg-green-100 text-green-900 border-green-500 font-black";
                      icon = <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />;
                    } else if (isThisSelected) {
                      btnStyle = "bg-red-100 text-red-900 border-red-500 font-black";
                      icon = <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />;
                    } else {
                      btnStyle = "bg-gray-50 text-gray-400 border-gray-200 opacity-60";
                      icon = <div className="w-4 h-4 shrink-0" />;
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleAnswerSelect(idx)}
                      disabled={isAnswered}
                      className={`w-full p-3 text-left rounded-2xl border-3 flex items-center justify-between gap-3 text-xs sm:text-sm font-black transition duration-150 shadow-sm ${btnStyle}`}
                    >
                      <span>{option}</span>
                      {icon}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Explanation Modal / Accent */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`p-4 rounded-3xl border-2 shadow-md ${
                  selectedAnswer === question.correctAnswerIndex 
                    ? 'bg-[#E8F5E9] border-[#4CAF50] text-[#2E7D32]' 
                    : 'bg-[#FFF3E0] border-[#FFE0B2] text-slate-800'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-xl bg-white shadow-sm shrink-0">
                    {selectedAnswer === question.correctAnswerIndex ? (
                      <span className="text-xl">🎉</span>
                    ) : (
                      <span className="text-xl">💡</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-extrabold text-xs sm:text-sm mb-0.5 flex items-center gap-1.5">
                      {selectedAnswer === question.correctAnswerIndex ? 'Ճի՛շտ է: Հրաշալի՛ է:' : 'Չէ՜, բայց արի՛ սովորենք միասին:'}
                    </h5>
                    <p className="text-xs leading-normal font-medium">{question.explanationArm}</p>
                    <div className="mt-1.5 text-[10px] bg-white/70 p-1.5 rounded-lg inline-block border border-black/5 font-extrabold text-[#EF6C00]">
                      <strong>Թարգմանությունը՝</strong> «{question.armenianSentence}»
                    </div>
                  </div>
                </div>

                <div className="mt-2 flex justify-end">
                  <button
                    onClick={handleNext}
                    className="bg-[#EF6C00] hover:bg-[#E65100] text-white font-extrabold uppercase px-4 py-2 rounded-xl flex items-center gap-1 transition duration-150 shadow-md active:scale-95 text-[10px]"
                  >
                    Հաջորդը <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        /* Quiz Finished Summary Frame */
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-6 rounded-3xl border-3 border-[#81C784] text-center shadow-lg relative z-10 flex-col flex justify-center items-center my-auto"
        >
          <div className="w-16 h-16 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-[#81C784]">
            <Award className="w-10 h-10 text-[#4CAF50] animate-bounce" />
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-[#2E7D32] mb-1">Փառահե՛ղ Ավարտ</h3>
          <p className="text-stone-500 font-bold mb-4 text-xs">Դուք բարեհաջող անցաք իսպաներեն անցյալ ժամանակաձևերի աուդիո վիկտորինան։</p>

          <div className="bg-[#FFF3E0] p-4 rounded-2xl border-2 border-[#FFE0B2] w-full max-w-xs mx-auto mb-5">
            <div className="text-[9px] font-black text-[#EF6C00] uppercase tracking-widest mb-1">Քո Արդյունքը</div>
            <div className="text-4xl font-black text-[#EF6C00] font-mono">
              {score} <span className="text-lg text-[#EF6C00]/80">/ {quizQuestions.length}</span>
            </div>
            <div className="mt-1 text-[10px] font-bold text-slate-500">
              {score >= 8 ? '⭐️ Դու իսկական իսպանախոս ես!' : score >= 5 ? '👍 Շատ լավ արդյունք, շարունակի՛ր այդպես:' : '💪 Կրկնի՛ր, և կստացվի ավելի լավ!'}
            </div>
          </div>

          <div className="flex justify-center gap-3 w-full max-w-sm">
            <button
              onClick={handleRestart}
              className="flex-1 bg-[#4CAF50] hover:bg-[#388E3C] text-white font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition duration-150 shadow-md active:scale-95 text-xs"
            >
              <RotateCcw className="w-4 h-4" />
              Կրկնել
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
