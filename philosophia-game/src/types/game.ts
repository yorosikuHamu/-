// ゲーム基盤の型定義

export type PhilosopherType = 'socrates' | 'plato' | 'aristotle' | 'heraclitus';

export type CardType = 'thought' | 'practice' | 'persistent_thought' | 'persistent_practice';

export type TargetType = 'self' | 'opponent' | 'both';

export interface Philosopher {
  id: PhilosopherType;
  name: string;
  nameJp: string;
  tribes: string[];
  ability: string;
  abilityJp: string;
}

export interface Card {
  id: string;
  name: string;
  nameJp: string;
  type: CardType;
  cost: {
    thought?: number;
    practice?: number;
    thinking?: number; // 思考力コスト
  };
  target: TargetType;
  condition?: string; // 発動条件
  effect: string;
  effectJp: string;
  additionalEffect?: string; // 追加効果
  additionalEffectJp?: string;
  specialEffect?: string; // 専用効果
  specialEffectJp?: string;
  canUseOnOpponentTurn?: boolean; // 相手ターンでも使用可能
  relatedPhilosopher?: PhilosopherType[];
}

export interface Deck {
  philosopher: PhilosopherType;
  cards: string[]; // カードIDの配列
}

export interface GameState {
  currentPlayer: 'player' | 'ai';
  phase: 'draw' | 'standby' | 'thought' | 'practice' | 'end';
  turn: number;
  
  player: PlayerState;
  ai: PlayerState;
  
  field: {
    playerField: Card[];
    aiField: Card[];
    realityZone: Card[]; // 現実界（墓地）
  };
}

export interface PlayerState {
  philosopher: PhilosopherType;
  thinking: number; // 思考力
  thoughtCount: number; // 思想回数
  practiceCount: number; // 実践回数
  hand: Card[];
  deck: Card[];
  influence?: Influence; // 影響
  reservedCards: Card[]; // 保留カード
}

export interface Influence {
  type: 'ignorance' | 'original_sin' | 'doubt' | 'tribe_idol' | 'market_idol' | 'cave_idol' | 'theater_idol';
  name: string;
  nameJp: string;
  effect: string;
  effectJp: string;
}

export interface GameAction {
  type: 'PLAY_CARD' | 'END_PHASE' | 'USE_ABILITY' | 'PASS_TURN';
  playerId: 'player' | 'ai';
  data?: any;
}

export interface AILevel {
  name: string;
  nameJp: string;
  difficulty: 'easy' | 'normal' | 'hard';
  description: string;
  descriptionJp: string;
}