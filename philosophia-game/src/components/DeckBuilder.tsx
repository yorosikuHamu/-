import React, { useState } from 'react';
import { useGameStore } from '../stores/gameStore';
import { philosophers } from '../data/philosophers';
import { cards } from '../data/cards';
import { PhilosopherType, Deck } from '../types/game';

const DeckBuilder: React.FC = () => {
  const { setScreen, selectedPhilosopher, setSelectedPhilosopher, setPlayerDeck } = useGameStore();
  const [currentDeck, setCurrentDeck] = useState<string[]>([]);
  const [selectedCards, setSelectedCards] = useState<Record<string, number>>({});

  // Get available cards for selected philosopher
  const getAvailableCards = () => {
    if (!selectedPhilosopher) return [];
    
    return Object.values(cards).filter(card => {
      // Include common cards and philosopher-specific cards
      return !card.relatedPhilosopher || 
             card.relatedPhilosopher.includes(selectedPhilosopher) ||
             card.condition?.includes('古代ギリシャ哲学者'); // Common ancient Greek cards
    });
  };

  const addCardToDeck = (cardId: string) => {
    const currentCount = selectedCards[cardId] || 0;
    if (currentCount < 5 && currentDeck.length < 40) {
      setSelectedCards({
        ...selectedCards,
        [cardId]: currentCount + 1
      });
      setCurrentDeck([...currentDeck, cardId]);
    }
  };

  const removeCardFromDeck = (cardId: string) => {
    const currentCount = selectedCards[cardId] || 0;
    if (currentCount > 0) {
      setSelectedCards({
        ...selectedCards,
        [cardId]: currentCount - 1
      });
      const newDeck = [...currentDeck];
      const index = newDeck.findIndex(id => id === cardId);
      if (index !== -1) {
        newDeck.splice(index, 1);
        setCurrentDeck(newDeck);
      }
    }
  };

  const createDefaultDeck = () => {
    if (!selectedPhilosopher) return;
    
    // Create a balanced default deck
    const defaultCards: Record<string, number> = {
      // Common cards (4 copies each)
      'philosophia': 4,
      'scholē': 3,
      'arête': 3,
      'psyche': 3,
      'truth_strike': 2,
      'care_of_soul': 4, // If ancient greek
    };

    // Add philosopher-specific cards
    if (selectedPhilosopher === 'socrates') {
      Object.assign(defaultCards, {
        'daimonion': 4,
        'ignorant_soul': 4,
        'delphic_oracle': 2,
        'dialectic': 3,
        'prison_of_body': 2
      });
    } else if (selectedPhilosopher === 'plato') {
      Object.assign(defaultCards, {
        'cave_truth': 3,
        'good_idea_search': 4,
        'idea_insight': 4,
        'recollection': 2,
        'idea_world': 1
      });
    } else if (selectedPhilosopher === 'aristotle') {
      Object.assign(defaultCards, {
        'formal_cause': 2,
        'material_cause': 2,
        'efficient_cause': 3,
        'final_cause': 3,
        'four_causes_inquiry': 4,
        'energeia': 3,
        'theoria': 3
      });
    } else if (selectedPhilosopher === 'heraclitus') {
      Object.assign(defaultCards, {
        'flowing_logos': 2,
        'panta_rei': 2,
        'primordial_fire': 1
      });
    }

    // Build deck array
    const newDeck: string[] = [];
    const newSelectedCards: Record<string, number> = {};
    
    for (const [cardId, count] of Object.entries(defaultCards)) {
      if (cards[cardId] && newDeck.length + count <= 40) {
        newSelectedCards[cardId] = count;
        for (let i = 0; i < count; i++) {
          newDeck.push(cardId);
        }
      }
    }
    
    setCurrentDeck(newDeck);
    setSelectedCards(newSelectedCards);
  };

  const saveDeck = () => {
    if (selectedPhilosopher && currentDeck.length === 40) {
      const deck: Deck = {
        philosopher: selectedPhilosopher,
        cards: currentDeck
      };
      setPlayerDeck(deck);
      setScreen('aiSelect');
    }
  };

  const getCardTypeColor = (type: string) => {
    switch (type) {
      case 'thought': return 'bg-blue-500 text-blue-100';
      case 'practice': return 'bg-green-500 text-green-100';
      case 'persistent_thought': return 'bg-purple-500 text-purple-100';
      case 'persistent_practice': return 'bg-orange-500 text-orange-100';
      default: return 'bg-gray-500 text-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-philosophy-900 via-philosophy-800 to-philosophy-700 p-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            デッキ構築
          </h1>
          <p className="text-philosophy-200">
            Deck Builder - Choose your philosopher and build your deck
          </p>
        </div>

        {/* Philosopher Selection */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20">
          <h2 className="text-xl font-semibold text-white mb-4">哲学者選択</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.values(philosophers).map((philosopher) => (
              <button
                key={philosopher.id}
                onClick={() => {
                  setSelectedPhilosopher(philosopher.id);
                  setCurrentDeck([]);
                  setSelectedCards({});
                }}
                className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedPhilosopher === philosopher.id
                    ? 'border-philosophy-400 bg-philosophy-600/30'
                    : 'border-white/20 bg-white/5 hover:border-philosophy-500'
                }`}
              >
                <div className="text-white font-semibold">{philosopher.nameJp}</div>
                <div className="text-philosophy-300 text-sm">{philosopher.name}</div>
              </button>
            ))}
          </div>
          
          {selectedPhilosopher && (
            <div className="mt-4 p-4 bg-white/5 rounded-lg">
              <div className="text-white font-medium mb-2">
                {philosophers[selectedPhilosopher].nameJp} の能力
              </div>
              <div className="text-philosophy-200 text-sm">
                {philosophers[selectedPhilosopher].abilityJp}
              </div>
            </div>
          )}
        </div>

        {selectedPhilosopher && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Available Cards */}
            <div className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-white">利用可能カード</h2>
                <button
                  onClick={createDefaultDeck}
                  className="bg-philosophy-600 hover:bg-philosophy-700 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  デフォルト構築
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                {getAvailableCards().map((card) => (
                  <div
                    key={card.id}
                    className="bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="text-white font-medium text-sm">{card.nameJp}</div>
                        <div className="text-philosophy-300 text-xs">{card.name}</div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${getCardTypeColor(card.type)}`}>
                        {card.type}
                      </span>
                    </div>
                    
                    <div className="text-philosophy-200 text-xs mb-3 line-clamp-2">
                      {card.effectJp}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-philosophy-300 text-xs">
                        コスト: {Object.entries(card.cost).map(([type, value]) => `${type}:${value}`).join(', ')}
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => removeCardFromDeck(card.id)}
                          disabled={!selectedCards[card.id]}
                          className="w-6 h-6 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:opacity-50 text-white rounded text-xs"
                        >
                          -
                        </button>
                        <span className="text-white text-sm min-w-[1rem] text-center">
                          {selectedCards[card.id] || 0}
                        </span>
                        <button
                          onClick={() => addCardToDeck(card.id)}
                          disabled={(selectedCards[card.id] || 0) >= 5 || currentDeck.length >= 40}
                          className="w-6 h-6 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:opacity-50 text-white rounded text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Deck */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <h2 className="text-xl font-semibold text-white mb-4">
                現在のデッキ ({currentDeck.length}/40)
              </h2>
              
              <div className="space-y-2 max-h-96 overflow-y-auto mb-4">
                {Object.entries(selectedCards)
                  .filter(([, count]) => count > 0)
                  .map(([cardId, count]) => (
                    <div key={cardId} className="bg-white/5 rounded p-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-white">{cards[cardId].nameJp}</span>
                        <span className="text-philosophy-200">×{count}</span>
                      </div>
                    </div>
                  ))}
              </div>

              <div className="space-y-3">
                <div className={`text-center py-2 rounded ${
                  currentDeck.length === 40 ? 'bg-green-600/20 text-green-200' : 'bg-yellow-600/20 text-yellow-200'
                }`}>
                  {currentDeck.length === 40 ? '✓ デッキ完成' : `あと${40 - currentDeck.length}枚必要`}
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setScreen('menu')}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors"
                  >
                    戻る
                  </button>
                  <button
                    onClick={saveDeck}
                    disabled={currentDeck.length !== 40}
                    className={`flex-1 py-2 px-4 rounded-lg transition-colors ${
                      currentDeck.length === 40
                        ? 'bg-philosophy-600 hover:bg-philosophy-700 text-white'
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    保存
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeckBuilder;