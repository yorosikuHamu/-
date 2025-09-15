import { create } from 'zustand';
import { GameState, PlayerState, PhilosopherType, AILevel, Deck } from '../types/game';
import { philosophers } from '../data/philosophers';
import { cards } from '../data/cards';

interface GameStore extends GameState {
  // Game setup
  selectedPhilosopher: PhilosopherType | null;
  selectedAILevel: AILevel | null;
  playerDeck: Deck | null;
  
  // UI state
  currentScreen: 'menu' | 'deckBuilder' | 'aiSelect' | 'game' | 'gameOver';
  
  // Actions
  setScreen: (screen: GameStore['currentScreen']) => void;
  setSelectedPhilosopher: (philosopher: PhilosopherType) => void;
  setSelectedAILevel: (aiLevel: AILevel) => void;
  setPlayerDeck: (deck: Deck) => void;
  startGame: () => void;
  resetGame: () => void;
  
  // Game actions
  drawCard: (playerId: 'player' | 'ai') => void;
  playCard: (playerId: 'player' | 'ai', cardId: string, targetId?: string) => void;
  endPhase: () => void;
  nextPhase: () => void;
}

const initialGameState: Omit<GameState, keyof GameStore> = {
  currentPlayer: 'player',
  phase: 'draw',
  turn: 1,
  player: {
    philosopher: 'socrates',
    thinking: 10,
    thoughtCount: 1,
    practiceCount: 1,
    hand: [],
    deck: [],
    reservedCards: []
  },
  ai: {
    philosopher: 'plato',
    thinking: 10,
    thoughtCount: 1,
    practiceCount: 1,
    hand: [],
    deck: [],
    reservedCards: []
  },
  field: {
    playerField: [],
    aiField: [],
    realityZone: []
  }
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialGameState,
  
  // UI state
  selectedPhilosopher: null,
  selectedAILevel: null,
  playerDeck: null,
  currentScreen: 'menu',
  
  // UI Actions
  setScreen: (screen) => set({ currentScreen: screen }),
  
  setSelectedPhilosopher: (philosopher) => set({ selectedPhilosopher: philosopher }),
  
  setSelectedAILevel: (aiLevel) => set({ selectedAILevel: aiLevel }),
  
  setPlayerDeck: (deck) => set({ playerDeck: deck }),
  
  startGame: () => {
    const state = get();
    if (!state.selectedPhilosopher || !state.selectedAILevel || !state.playerDeck) {
      return;
    }
    
    // Create shuffled deck for player
    const shuffledPlayerDeck = [...state.playerDeck.cards]
      .map(cardId => cards[cardId])
      .sort(() => Math.random() - 0.5);
    
    // Create AI deck (simple for now - same philosopher)
    const aiDeck = [...state.playerDeck.cards]
      .map(cardId => cards[cardId])
      .sort(() => Math.random() - 0.5);
    
    // Draw initial hands
    const playerHand = shuffledPlayerDeck.splice(0, 5);
    const aiHand = aiDeck.splice(0, 5);
    
    set({
      currentScreen: 'game',
      currentPlayer: 'player',
      phase: 'draw',
      turn: 1,
      player: {
        philosopher: state.selectedPhilosopher,
        thinking: 10,
        thoughtCount: 1,
        practiceCount: 1,
        hand: playerHand,
        deck: shuffledPlayerDeck,
        reservedCards: []
      },
      ai: {
        philosopher: 'plato', // AI always uses Plato for now
        thinking: 10,
        thoughtCount: 1,
        practiceCount: 1,
        hand: aiHand,
        deck: aiDeck,
        reservedCards: []
      },
      field: {
        playerField: [],
        aiField: [],
        realityZone: []
      }
    });
  },
  
  resetGame: () => set({
    ...initialGameState,
    currentScreen: 'menu',
    selectedPhilosopher: null,
    selectedAILevel: null,
    playerDeck: null
  }),
  
  // Game Actions
  drawCard: (playerId) => set((state) => {
    const playerState = state[playerId];
    if (playerState.deck.length === 0) return state;
    
    const newCard = playerState.deck[0];
    const newDeck = playerState.deck.slice(1);
    const newHand = [...playerState.hand, newCard];
    
    return {
      ...state,
      [playerId]: {
        ...playerState,
        hand: newHand,
        deck: newDeck
      }
    };
  }),
  
  playCard: (playerId, cardId) => {
    // Basic card play logic - to be expanded
    console.log(`${playerId} plays card ${cardId}`);
  },
  
  endPhase: () => set((state) => {
    // Reset resource counts at start of turn
    if (state.phase === 'draw') {
      const currentPlayerState = state[state.currentPlayer];
      return {
        ...state,
        [state.currentPlayer]: {
          ...currentPlayerState,
          thoughtCount: 1,
          practiceCount: 1
        }
      };
    }
    return state;
  }),
  
  nextPhase: () => set((state) => {
    const phases = ['draw', 'standby', 'thought', 'practice', 'end'] as const;
    const currentIndex = phases.indexOf(state.phase);
    
    if (currentIndex === phases.length - 1) {
      // End of turn, switch player
      return {
        ...state,
        currentPlayer: state.currentPlayer === 'player' ? 'ai' : 'player',
        phase: 'draw',
        turn: state.currentPlayer === 'ai' ? state.turn + 1 : state.turn
      };
    } else {
      // Next phase
      return {
        ...state,
        phase: phases[currentIndex + 1]
      };
    }
  })
}));