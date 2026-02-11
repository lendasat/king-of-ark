import { useCallback } from 'react';
import SettingsMenu from './components/SettingsMenu';
import Throne from './components/Throne';
import StealButton from './components/StealButton';
import GameHistory from './components/GameHistory';
import { useIdentity } from './hooks/useIdentity';
import { useGameState } from './hooks/useGameState';
import './App.css';

function App() {
  const { pubkey, nsec, loading: identityLoading } = useIdentity();
  const { game, history, loading: gameLoading, error, refresh } = useGameState();

  const handleSteal = useCallback(
    (bidAmount) => {
      // TODO: real offchain spend flow via Ark SDK
      console.log('Steal attempt:', { bidAmount, pubkey });
      // After successful steal, refresh game state:
      // refresh();
    },
    [pubkey],
  );

  if (identityLoading || gameLoading) {
    return <div className="app loading">Loading...</div>;
  }

  if (error) {
    return (
      <div className="app loading">
        <p>Failed to load game state</p>
        <button onClick={refresh}>Retry</button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="top-bar">
        <span className="top-bar-brand">Game of Arks</span>
        <SettingsMenu nsec={nsec} pubkey={pubkey} />
      </header>
      <main className="game">
        <Throne game={game} />
        <StealButton throneValue={game.value} onSteal={handleSteal} />
        <GameHistory history={history} />
      </main>
    </div>
  );
}

export default App;
