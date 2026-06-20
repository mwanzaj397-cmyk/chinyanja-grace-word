export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  questions: Question[];
}

export const QUIZZES_DATA: Quiz[] = [
  {
    id: 'gen-1',
    title: 'Chipangano Chakale - Genesis',
    level: 'beginner',
    questions: [
      {
        id: 'q1',
        question: "Ndani adalenga kumwamba ndi dziko lapansi?",
        options: ["Adam", "Mulungu", "Noa", "Mose"],
        correctAnswer: 1,
        explanation: "Pachiyambi Mulungu adalenga kumwamba ndi dziko lapansi (Genesis 1:1)."
      },
      {
        id: 'q2',
        question: "Kodi munthu woyamba kukhala m'munda wa Edeni anali ndani?",
        options: ["Yesu", "Abraham", "Adam", "Dafide"],
        correctAnswer: 2,
        explanation: "Adam anali munthu woyamba kulengedwa ndi Mulungu."
      }
    ]
  }
];
