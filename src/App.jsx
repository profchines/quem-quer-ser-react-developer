import React, { useEffect, useState } from 'react';
import { Home } from './pages/Home';
import { Game } from './pages/Game';
import { Result } from './pages/Result';
import { useLocalStorage } from './hooks/useLocalStorage';

const emptyBestResult = {
  playerName: '',
  bestPrize: 0,
  bestCorrect: 0,
};

export default function App() {
  const [savedName, setSavedName] = useLocalStorage('react-developer-player', '');
  const [bestResult, setBestResult] = useLocalStorage('react-developer-best-result', emptyBestResult);
  const [screen, setScreen] = useState('home');
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!result) return;

    if (result.score > bestResult.bestPrize || result.correctAnswers > bestResult.bestCorrect) {
      setBestResult({
        playerName: result.playerName,
        bestPrize: Math.max(result.score, bestResult.bestPrize),
        bestCorrect: Math.max(result.correctAnswers, bestResult.bestCorrect),
      });
    }
  }, [bestResult, result, setBestResult]);

  if (screen === 'home') {
    return (
      <Home
        playerName={savedName}
        setPlayerName={setSavedName}
        bestResult={bestResult}
        onStart={(playerName) => {
          setSavedName(playerName);
          setResult(null);
          setScreen('game');
        }}
      />
    );
  }

  if (screen === 'result' && result) {
    return (
      <Result
        game={result}
        bestResult={bestResult}
        onRestart={() => {
          setResult(null);
          setScreen('home');
        }}
      />
    );
  }

  return (
    <Game
      playerName={savedName || 'React Developer'}
      onFinish={(gameResult) => {
        setResult(gameResult);
        setScreen('result');
      }}
    />
  );
}
