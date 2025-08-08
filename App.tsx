
import React, { useState, useCallback } from 'react';
import Gameboard from './components/Gameboard';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import { type GameState } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState<number>(0);
  const [finalScore, setFinalScore] = useState<number>(0);

  const handleStart = useCallback(() => {
    setScore(0);
    setGameState('playing');
  }, []);

  const handleGameOver = useCallback((currentScore: number) => {
    setFinalScore(currentScore);
    setGameState('gameOver');
  }, []);

  const handleRestart = useCallback(() => {
    handleStart();
  }, [handleStart]);

  const renderContent = () => {
    switch (gameState) {
      case 'playing':
        return (
          <Gameboard
            score={score}
            setScore={setScore}
            onGameOver={handleGameOver}
          />
        );
      case 'gameOver':
        return <GameOverScreen score={finalScore} onRestart={handleRestart} />;
      case 'idle':
      default:
        return <StartScreen onStart={handleStart} />;
    }
  };

  return (
    <main className="bg-slate-900 text-white min-h-screen flex flex-col items-center justify-center font-mono p-4">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <header className="mb-4 text-center">
          <h1 className="text-5xl font-bold tracking-wider text-emerald-400">
            Ladder Snake
          </h1>
          <p className="text-slate-400 mt-2">
            Grow long enough to reach the second floor!
          </p>
        </header>
        {renderContent()}
      </div>
    </main>
  );
};

export default App;
