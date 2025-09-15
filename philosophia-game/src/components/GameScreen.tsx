import React from 'react';
import { useGameStore } from '../stores/gameStore';
import { philosophers } from '../data/philosophers';

const GameScreen: React.FC = () => {
  const { 
    player, 
    ai, 
    currentPlayer, 
    phase, 
    turn,
    nextPhase,
    resetGame,
    drawCard
  } = useGameStore();

  const handleNextPhase = () => {
    if (phase === 'draw' && turn > 1) {
      drawCard(currentPlayer);
    }
    nextPhase();
  };

  const getPhaseColor = (currentPhase: string) => {
    switch (currentPhase) {
      case 'draw': return 'bg-blue-500';
      case 'standby': return 'bg-yellow-500';
      case 'thought': return 'bg-purple-500';
      case 'practice': return 'bg-green-500';
      case 'end': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getPhaseText = (phase: string) => {
    switch (phase) {
      case 'draw': return 'ドロー';
      case 'standby': return 'スタンバイ';
      case 'thought': return '思想';
      case 'practice': return '実践';
      case 'end': return 'エンド';
      default: return phase;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-philosophy-900 via-philosophy-800 to-philosophy-700 p-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Game Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 mb-4 border border-white/20">
          <div className="flex justify-between items-center">
            
            {/* Turn & Phase Info */}
            <div className="flex items-center space-x-4">
              <div className="text-white">
                <span className="text-lg font-bold">ターン {turn}</span>
                <span className="ml-2 text-philosophy-200">
                  {currentPlayer === 'player' ? 'あなた' : 'AI'} のターン
                </span>
              </div>
              
              <div className={`px-4 py-2 rounded-full text-white font-semibold ${getPhaseColor(phase)}`}>
                {getPhaseText(phase)}フェイズ
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <button
                onClick={handleNextPhase}
                className="bg-philosophy-600 hover:bg-philosophy-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                次のフェイズ
              </button>
              <button
                onClick={resetGame}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                ゲーム終了
              </button>
            </div>
          </div>
        </div>

        {/* Game Field */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* AI Area */}
          <div className="lg:col-span-3 bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <div className="text-center mb-4">
              <h3 className="text-lg font-semibold text-white">
                AI - {philosophers[ai.philosopher].nameJp}
              </h3>
              <div className="flex justify-center items-center space-x-6 mt-2">
                <div className="text-philosophy-200">
                  思考力: <span className="text-white font-bold text-xl">{ai.thinking}/10</span>
                </div>
                <div className="text-philosophy-200">
                  手札: <span className="text-white font-bold">{ai.hand.length}</span>枚
                </div>
                <div className="text-philosophy-200">
                  山札: <span className="text-white font-bold">{ai.deck.length}</span>枚
                </div>
                <div className="text-philosophy-200">
                  思想: <span className="text-white font-bold">{ai.thoughtCount}</span>
                </div>
                <div className="text-philosophy-200">
                  実践: <span className="text-white font-bold">{ai.practiceCount}</span>
                </div>
              </div>
            </div>
            
            {/* AI Hand (face down) */}
            <div className="flex justify-center space-x-2 mb-4">
              {ai.hand.map((_, index) => (
                <div 
                  key={index}
                  className="w-12 h-18 bg-philosophy-700 border-2 border-philosophy-500 rounded-lg flex items-center justify-center"
                >
                  <span className="text-philosophy-300 text-xs">?</span>
                </div>
              ))}
            </div>

            {/* AI Field */}
            <div className="min-h-[100px] bg-white/5 rounded-lg p-4 border-2 border-dashed border-white/20 flex items-center justify-center">
              <span className="text-philosophy-300">AIのフィールド</span>
            </div>
          </div>

          {/* Center Field */}
          <div className="lg:col-span-3 bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <h3 className="text-center text-lg font-semibold text-white mb-4">フィールド中央</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Philosopher Cards */}
              <div className="text-center">
                <div className="bg-philosophy-600 rounded-lg p-4 mb-2">
                  <div className="text-white font-bold">{philosophers[player.philosopher].nameJp}</div>
                  <div className="text-philosophy-200 text-sm">{philosophers[player.philosopher].name}</div>
                </div>
                <div className="text-philosophy-300 text-sm">あなたの哲学者</div>
              </div>
              
              <div className="text-center">
                <div className="bg-red-600 rounded-lg p-4 mb-2">
                  <div className="text-white font-bold">{philosophers[ai.philosopher].nameJp}</div>
                  <div className="text-red-200 text-sm">{philosophers[ai.philosopher].name}</div>
                </div>
                <div className="text-philosophy-300 text-sm">AIの哲学者</div>
              </div>
            </div>

            {/* Reality Zone */}
            <div className="mt-4 bg-white/5 rounded-lg p-4 border-2 border-dashed border-white/20">
              <div className="text-center text-philosophy-300">現実界（墓地）</div>
            </div>
          </div>

          {/* Player Area */}
          <div className="lg:col-span-3 bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            {/* Player Field */}
            <div className="min-h-[100px] bg-white/5 rounded-lg p-4 border-2 border-dashed border-white/20 flex items-center justify-center mb-4">
              <span className="text-philosophy-300">あなたのフィールド</span>
            </div>

            {/* Player Hand */}
            <div className="mb-4">
              <h4 className="text-white font-semibold mb-2">手札</h4>
              <div className="flex flex-wrap gap-2">
                {player.hand.map((card, index) => (
                  <div 
                    key={index}
                    className="bg-white/10 border border-white/20 rounded-lg p-3 min-w-[150px] hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    <div className="text-white font-medium text-sm">{card.nameJp}</div>
                    <div className="text-philosophy-300 text-xs">{card.name}</div>
                    <div className="text-philosophy-200 text-xs mt-1">
                      コスト: {Object.entries(card.cost).map(([type, value]) => `${type}:${value}`).join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Player Stats */}
            <div className="text-center">
              <h3 className="text-lg font-semibold text-white mb-2">
                あなた - {philosophers[player.philosopher].nameJp}
              </h3>
              <div className="flex justify-center items-center space-x-6">
                <div className="text-philosophy-200">
                  思考力: <span className="text-white font-bold text-xl">{player.thinking}/10</span>
                </div>
                <div className="text-philosophy-200">
                  山札: <span className="text-white font-bold">{player.deck.length}</span>枚
                </div>
                <div className="text-philosophy-200">
                  思想: <span className="text-white font-bold">{player.thoughtCount}</span>
                </div>
                <div className="text-philosophy-200">
                  実践: <span className="text-white font-bold">{player.practiceCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameScreen;