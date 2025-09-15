import React from 'react';
import { useGameStore } from './stores/gameStore';
import MainMenu from './components/MainMenu';
import DeckBuilder from './components/DeckBuilder';
import AILevelSelect from './components/AILevelSelect';
import GameScreen from './components/GameScreen';

function App() {
  const { currentScreen } = useGameStore();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'menu':
        return <MainMenu />;
      case 'deckBuilder':
        return <DeckBuilder />;
      case 'aiSelect':
        return <AILevelSelect />;
      case 'game':
        return <GameScreen />;
      case 'gameOver':
        return <div>Game Over Screen - Coming Soon</div>;
      default:
        return <MainMenu />;
    }
  };

  return (
    <div className="App">
      {renderScreen()}
    </div>
  );
}

export default App;
