// Game of Arks — VTXO chain-walking service
//
// Hardcodes the genesis VTXO. On load, starts from the last known VTXO
// (cached in localStorage) and walks the spend chain until it finds the
// current unspent VTXO. Builds history along the way.

import type { IndexerProvider } from '@arkade-os/sdk';

export interface Outpoint {
  txid: string;
  vout: number;
}

export interface GameState {
  txid: string;
  vout: number;
  value: number;
  king: string | null;
  round: number;
  createdAt: number;
  claimTimeout: number;
}

export interface HistoryEntry {
  round: number;
  pubkey: string;
  value: number;
  timestamp: number;
  txid: string;
  vout: number;
}

interface Cache {
  genesis: string;
  txid: string;
  vout: number;
  round: number;
  history: HistoryEntry[];
}

export const GENESIS_VTXO: Outpoint = {
  txid: 'c664044d4fb0e2a297b304d95e1ed75a1c7a1a1093a9370ff79bed2ac377c21a',
  vout: 0,
};

export const GENESIS_VALUE = 500; // sats
export const CLAIM_TIMEOUT_MS = 60 * 60 * 1000; // 1 hour

const CACHE_KEY = 'game-of-arks:latest-vtxo';

function loadCache(): Cache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as Cache) : null;
  } catch {
    return null;
  }
}

function saveCache(data: Cache): void {
  localStorage.setItem(CACHE_KEY, JSON.stringify(data));
}

// Walk the VTXO spend chain from a starting point until we find the
// current unspent VTXO. Returns { current, history }.
export async function walkChain(
  indexerProvider: IndexerProvider,
): Promise<{ current: GameState; history: HistoryEntry[] }> {
  const cache = loadCache();
  const cacheValid = cache?.genesis === GENESIS_VTXO.txid;

  let cursor: Outpoint = cacheValid
    ? { txid: cache.txid, vout: cache.vout }
    : { ...GENESIS_VTXO };

  let round = cacheValid ? cache.round : 1;
  const history: HistoryEntry[] = cacheValid ? (cache.history ?? []) : [];

  while (true) {
    const { vtxos } = await indexerProvider.getVtxos({
      outpoints: [cursor],
    });

    const vtxo = vtxos?.[0];

    if (!vtxo) {
      break;
    }

    if (!vtxo.isSpent) {
      const current: GameState = {
        txid: cursor.txid,
        vout: cursor.vout,
        value: Number(vtxo.amount),
        king: vtxo.script,
        round,
        createdAt: new Date(vtxo.createdAt).getTime(),
        claimTimeout: CLAIM_TIMEOUT_MS,
      };

      saveCache({ genesis: GENESIS_VTXO.txid, txid: cursor.txid, vout: cursor.vout, round, history });

      return { current, history };
    }

    history.push({
      round,
      pubkey: vtxo.script,
      value: Number(vtxo.amount),
      timestamp: new Date(vtxo.createdAt).getTime(),
      txid: cursor.txid,
      vout: cursor.vout,
    });

    cursor = { txid: vtxo.spentBy!, vout: 0 };
    round++;
  }

  return {
    current: {
      txid: GENESIS_VTXO.txid,
      vout: GENESIS_VTXO.vout,
      value: GENESIS_VALUE,
      king: null,
      round: 1,
      createdAt: Date.now(),
      claimTimeout: CLAIM_TIMEOUT_MS,
    },
    history: [],
  };
}
