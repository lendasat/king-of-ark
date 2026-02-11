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
      console.log('[game] Loading game state...');
      const { current, history: hist } = await walkChain(indexer);
      console.log('[game] Walk result:', { current, historyLength: hist.length });
      if (!current) {
        setError('Genesis VTXO not found on the indexer');
      } else {
        setGame(current);
        setError(null);
      }
      setHistory(hist.slice().reverse());
    } catch (err) {
      console.error('[game] Failed to load game state:', err);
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
