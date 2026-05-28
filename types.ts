export interface QuizQuestion {
  id: number;
  spanishSentence: string;
  armenianSentence: string;
  translationOptions: string[];
  correctAnswerIndex: number;
  explanationArm: string;
  tenseUsed: 'Indefinido' | 'Imperfecto' | 'Perfecto';
  difficulty: 'հեշտ' | 'միջին' | 'դժվար'; // easy | medium | hard in Armenian
  illustrationSeed: string; // seed for visual presentation
}

export interface PlayerScore {
  p1: number;
  p2: number;
}
