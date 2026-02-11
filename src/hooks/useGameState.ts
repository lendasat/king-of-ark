import { useState, useEffect, useCallback } from 'react';
import { indexer } from '../services/arkade';
import { walkChain } from '../services/gameService';
import type { GameState, HistoryEntry } from '../services/gameService';

export function useGameState() {
  const [game, setGame] = useState<GameState | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const { current, history: hist } = await walkChain(indexer);
      setGame(current);
      setHistory(hist.slice().reverse());
      setError(null);
    } catch (err) {
      console.error('Failed to load game state:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { game, history, loading, error, refresh: load };
}
