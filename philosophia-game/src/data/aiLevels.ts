import { AILevel } from '../types/game';

export const aiLevels: AILevel[] = [
  {
    name: 'Beginner Student',
    nameJp: '初心者の弟子',
    difficulty: 'easy',
    description: 'A novice philosopher who makes basic moves and simple decisions.',
    descriptionJp: 'basic的な手を打つ初心者。簡単な判断しかできない。'
  },
  
  {
    name: 'Thoughtful Scholar',
    nameJp: '思慮深い学者',
    difficulty: 'normal', 
    description: 'A balanced philosopher who considers strategy and tactics moderately.',
    descriptionJp: '戦略と戦術をほどほどに考える、バランスの取れた哲学者。'
  },
  
  {
    name: 'Master Philosopher',
    nameJp: '哲学の巨匠',
    difficulty: 'hard',
    description: 'An advanced AI that predicts moves, optimizes combos, and plays strategically.',
    descriptionJp: '手を予測し、コンボを最適化し、戦略的にプレイする上級AI。'
  }
];