const NOW = Date.now();

export const MOCK_GAME_STATE = {
  currentKing: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2',
  throneValue: 665,
  previousValue: 605,
  roundNumber: 4,
  lastStealTime: NOW - 23 * 60 * 1000,
  claimTimeout: 60 * 60 * 1000,
  contractAddress: 'tark1qgame...contract',
  vtxo: {
    txid: 'abc123def456...mock',
    vout: 0,
  },
};

export const MOCK_HISTORY = [
  { round: 4, pubkey: 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2', value: 665, timestamp: NOW - 23 * 60 * 1000 },
  { round: 3, pubkey: 'f1e2d3c4b5a6f7e8d9c0b1a2f3e4d5c6b7a8f9e0d1c2b3a4f5e6d7c8b9a0f1e2', value: 605, timestamp: NOW - 45 * 60 * 1000 },
  { round: 2, pubkey: 'c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4', value: 550, timestamp: NOW - 2 * 60 * 60 * 1000 },
  { round: 1, pubkey: 'a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1', value: 500, timestamp: NOW - 5 * 60 * 60 * 1000 },
];
