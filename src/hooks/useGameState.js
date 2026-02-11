import { useState, useEffect, useCallback } from 'react';
import { indexer } from '../services/arkade';
import { walkChain } from '../services/gameService';

export function useGameState() {
  const [game, setGame] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      const { current, history: hist } = await walkChain(indexer);
      setGame(current);
      setHistory(hist.slice().reverse()); // newest first
      setError(null);
    } catch (err) {
      console.error('Failed to load game state:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { game, history, loading, error, refresh: load };
}
