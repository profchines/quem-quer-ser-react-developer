import React, { useEffect, useReducer } from 'react';
import { Home } from './pages/Home';
import { Game } from './pages/Game';
import { Result } from './pages/Result';
import { gameReducer, initialGameState } from './reducers/gameReducer';
import { useLocalStorage } from './hooks/useLocalStorage';

const emptyBestResult = {
  playerName: '',
  bestPrize: 0,
  bestCorrect: 0,
};

export default function App() {
  const [savedName, setSavedName] = useLocalStorage('react-developer-player', '');
  const [bestResult, setBestResult] = useLocalStorage('react-developer-best-result', emptyBestResult);
  const [game, dispatch] = useReducer(gameReducer, {
    ...initialGameState,
    playerName: savedName,
  });

  useEffect(() => {
    if (game.status !== 'finished') return;

    if (game.score > bestResult.bestPrize || game.correctAnswers > bestResult.bestCorrect) {
      setBestResult({
        playerName: game.playerName,
        bestPrize: Math.max(game.score, bestResult.bestPrize),
        bestCorrect: Math.max(game.correctAnswers, bestResult.bestCorrect),
      });
    }
  }, [bestResult, game, setBestResult]);

  if (game.status === 'idle') {
    return (
      <Home
        playerName={savedName}
        setPlayerName={setSavedName}
        bestResult={bestResult}
        onStart={(playerName) => {
          setSavedName(playerName);
          dispatch({ type: 'START_GAME', payload: { playerName } });
        }}
      />
    );
  }

  if (game.status === 'finished') {
    return <Result game={game} bestResult={bestResult} onRestart={() => dispatch({ type: 'RESTART_GAME' })} />;
  }

  return <Game game={game} dispatch={dispatch} />;
}
