import React from 'react';
import { useGameStore } from '../stores/gameStore';
import { aiLevels } from '../data/aiLevels';

const AILevelSelect: React.FC = () => {
  const { setScreen, selectedAILevel, setSelectedAILevel, playerDeck, startGame } = useGameStore();

  const handleStartGame = () => {
    if (selectedAILevel && playerDeck) {
      startGame();
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500 text-green-100';
      case 'normal': return 'bg-yellow-500 text-yellow-100';  
      case 'hard': return 'bg-red-500 text-red-100';
      default: return 'bg-gray-500 text-gray-100';
    }
  };

  const getDifficultyIcon = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '🌱';
      case 'normal': return '🌿';
      case 'hard': return '🌳';
      default: return '❓';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-philosophy-900 via-philosophy-800 to-philosophy-700 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-2xl w-full mx-4">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            AI難易度選択
          </h1>
          <p className="text-philosophy-200">
            Challenge Level Selection
          </p>
        </div>

        {/* AI Level Cards */}
        <div className="space-y-4 mb-8">
          {aiLevels.map((aiLevel, index) => (
            <div
              key={index}
              onClick={() => setSelectedAILevel(aiLevel)}
              className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 transform hover:scale-105 ${
                selectedAILevel?.difficulty === aiLevel.difficulty
                  ? 'border-philosophy-400 bg-philosophy-600/30 shadow-lg'
                  : 'border-white/20 bg-white/5 hover:border-philosophy-500 hover:bg-white/10'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{getDifficultyIcon(aiLevel.difficulty)}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {aiLevel.nameJp}
                    </h3>
                    <p className="text-philosophy-300 text-sm">
                      {aiLevel.name}
                    </p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(aiLevel.difficulty)}`}>
                  {aiLevel.difficulty.toUpperCase()}
                </span>
              </div>
              
              <p className="text-philosophy-200 text-sm leading-relaxed">
                {aiLevel.descriptionJp}
              </p>
              <p className="text-philosophy-300 text-xs mt-1 italic">
                {aiLevel.description}
              </p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={() => setScreen('deckBuilder')}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
          >
            戻る
          </button>
          
          <button
            onClick={handleStartGame}
            disabled={!selectedAILevel || !playerDeck}
            className={`flex-1 font-semibold py-3 px-6 rounded-xl transition-all duration-200 ${
              selectedAILevel && playerDeck
                ? 'bg-philosophy-600 hover:bg-philosophy-700 text-white transform hover:scale-105'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            ゲーム開始
          </button>
        </div>

        {/* Status Messages */}
        {!playerDeck && (
          <div className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
            <p className="text-red-200 text-sm text-center">
              ⚠️ 先にデッキを構築してください
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AILevelSelect;