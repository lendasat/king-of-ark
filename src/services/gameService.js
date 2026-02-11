// Game of Arks — VTXO chain-walking service
//
// Hardcodes the genesis VTXO. On load, starts from the last known VTXO
// (cached in localStorage) and walks the spend chain until it finds the
// current unspent VTXO. Builds history along the way.

const GENESIS_VTXO = {
  txid: '0000000000000000000000000000000000000000000000000000000000000000',
  vout: 0,
};

const GENESIS_VALUE = 500; // sats
const CLAIM_TIMEOUT_MS = 60 * 60 * 1000; // 1 hour

const CACHE_KEY = 'game-of-arks:latest-vtxo';

function loadCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveCache(data) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(data));
}

// Walk the VTXO spend chain from a starting point until we find the
// current unspent VTXO. Returns { current, history }.
//
// `indexerProvider` is the Ark SDK indexer instance.
export async function walkChain(indexerProvider) {
  const cache = loadCache();

  // Start from cache or genesis
  let cursor = cache
    ? { txid: cache.txid, vout: cache.vout }
    : { ...GENESIS_VTXO };

  let startRound = cache ? cache.round : 1;
  let history = cache?.history || [];

  // Walk until we find the current unspent VTXO
  let round = startRound;

  while (true) {
    const { vtxos } = await indexerProvider.getVtxos({
      outpoints: [cursor],
    });

    const vtxo = vtxos?.[0];

    if (!vtxo) {
      // VTXO not found — we're at genesis or something is wrong
      break;
    }

    if (!vtxo.isSpent) {
      // Found the current throne
      const current = {
        txid: cursor.txid,
        vout: cursor.vout,
        value: Number(vtxo.amount),
        king: vtxo.script, // pubkey extracted from script
        round,
        createdAt: new Date(vtxo.createdAt).getTime(),
        claimTimeout: CLAIM_TIMEOUT_MS,
      };

      // Cache for next startup
      saveCache({
        txid: cursor.txid,
        vout: cursor.vout,
        round,
        history,
      });

      return { current, history };
    }

    // VTXO was spent — record in history and follow
    history.push({
      round,
      pubkey: vtxo.script,
      value: Number(vtxo.amount),
      timestamp: new Date(vtxo.createdAt).getTime(),
      txid: cursor.txid,
    });

    // Follow the spend
    cursor = { txid: vtxo.spentBy, vout: 0 };
    round++;
  }

  // Fallback: no data yet (genesis not funded)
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

export { GENESIS_VTXO, GENESIS_VALUE, CLAIM_TIMEOUT_MS };
