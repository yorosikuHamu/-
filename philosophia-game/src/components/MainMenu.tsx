import React from 'react';
import { useGameStore } from '../stores/gameStore';

const MainMenu: React.FC = () => {
  const { setScreen } = useGameStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-philosophy-900 via-philosophy-800 to-philosophy-700 flex items-center justify-center">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md w-full mx-4">
        
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            フィロソフィア
          </h1>
          <p className="text-philosophy-200 text-lg">
            Philosophia Card Game
          </p>
          <p className="text-philosophy-300 text-sm mt-2">
            哲学対戦カードゲーム
          </p>
        </div>

        {/* Menu Options */}
        <div className="space-y-4">
          <button
            onClick={() => setScreen('deckBuilder')}
            className="w-full bg-philosophy-600 hover:bg-philosophy-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <div className="text-left">
              <div className="text-lg">デッキ構築</div>
              <div className="text-sm text-philosophy-200">Deck Builder</div>
            </div>
          </button>

          <button
            onClick={() => setScreen('aiSelect')}
            className="w-full bg-philosophy-600 hover:bg-philosophy-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            <div className="text-left">
              <div className="text-lg">AI対戦</div>
              <div className="text-sm text-philosophy-200">VS AI</div>
            </div>
          </button>

          <button
            disabled
            className="w-full bg-gray-600 text-gray-400 font-semibold py-4 px-6 rounded-xl cursor-not-allowed opacity-50"
          >
            <div className="text-left">
              <div className="text-lg">オンライン対戦</div>
              <div className="text-sm text-gray-300">Online Battle (Coming Soon)</div>
            </div>
          </button>

          <button
            disabled
            className="w-full bg-gray-600 text-gray-400 font-semibold py-4 px-6 rounded-xl cursor-not-allowed opacity-50"
          >
            <div className="text-left">
              <div className="text-lg">ルール説明</div>
              <div className="text-sm text-gray-300">Rules (Coming Soon)</div>
            </div>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-philosophy-300 text-sm">
          <p>古代ギリシャの知恵を現代に</p>
          <p className="text-xs mt-1 text-philosophy-400">
            Version 1.0.0 Alpha
          </p>
        </div>
      </div>
    </div>
  );
};

export default MainMenu;