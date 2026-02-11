import { useState, useCallback } from 'react';
import SettingsMenu from './components/SettingsMenu';
import Throne from './components/Throne';
import StealButton from './components/StealButton';
import GameHistory from './components/GameHistory';
import { useIdentity } from './hooks/useIdentity';
import { MOCK_GAME_STATE, MOCK_HISTORY } from './data/mockGameState';
import './App.css';

function App() {
  const { pubkey, skHex, loading } = useIdentity();
  const [game, setGame] = useState(MOCK_GAME_STATE);
  const [history, setHistory] = useState(MOCK_HISTORY);

  const handleSteal = useCallback(
    (bidAmount) => {
      // Mock steal — replace with real offchain spend flow
      const newRound = game.roundNumber + 1;
      const now = Date.now();

      setGame((prev) => ({
        ...prev,
        currentKing: pubkey,
        previousValue: prev.throneValue,
        throneValue: bidAmount,
        roundNumber: newRound,
        lastStealTime: now,
      }));

      setHistory((prev) => [
        { round: newRound, pubkey, value: bidAmount, timestamp: now },
        ...prev,
      ]);
    },
    [game.roundNumber, pubkey],
  );

  if (loading) {
    return <div className="app loading">Generating identity...</div>;
  }

  return (
    <div className="app">
      <header className="top-bar">
        <span className="top-bar-brand">Game of Arks</span>
        <SettingsMenu skHex={skHex} pubkey={pubkey} />
      </header>
      <main className="game">
        <Throne game={game} />
        <StealButton throneValue={game.throneValue} onSteal={handleSteal} />
        <GameHistory history={history} />
      </main>
    </div>
  );
}

export default App;
