import { useState, useEffect, useCallback } from 'react';
import { walkChain, GENESIS_VTXO, GENESIS_VALUE, CLAIM_TIMEOUT_MS } from '../services/gameService';

// Mock indexer that simulates the chain for development.
// Replace with real Ark SDK indexer provider once available.
const MOCK_NOW = Date.now();
const MOCK_CHAIN = [
  { txid: GENESIS_VTXO.txid, vout: 0, amount: '500', script: 'a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1', createdAt: new Date(MOCK_NOW - 5 * 3600000).toISOString(), isSpent: true, spentBy: 'tx_round2' },
  { txid: 'tx_round2', vout: 0, amount: '550', script: 'c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4', createdAt: new Date(MOCK_NOW - 2 * 3600000).toISOString(), isSpent: true, spentBy: 'tx_round3' },
  { txid: 'tx_round3', vout: 0, amount: '605', script: 'f1e2d3c4b5a6f7e8d9c0b1a2f3e4d5c6b7a8f9e0d1c2b3a4f5e6d7c8b9a0f1e2', createdAt: new Date(MOCK_NOW - 45 * 60000).toISOString(), isSpent: true, spentBy: 'tx_round4' },
  { txid: 'tx_round4', vout: 0, amount: '665', script: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2', createdAt: new Date(MOCK_NOW - 23 * 60000).toISOString(), isSpent: false, spentBy: null },
];

const mockIndexer = {
  async getVtxos({ outpoints }) {
    const [op] = outpoints;
    const vtxo = MOCK_CHAIN.find((v) => v.txid === op.txid && v.vout === op.vout);
    return { vtxos: vtxo ? [vtxo] : [] };
  },
};

export function useGameState() {
  const [game, setGame] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      // TODO: replace mockIndexer with real Ark SDK indexer
      const { current, history: hist } = await walkChain(mockIndexer);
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
