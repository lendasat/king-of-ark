export function truncatePubkey(pk: string | null): string {
  if (!pk || pk.length < 16) return pk || '—';
  return pk.slice(0, 8) + '...' + pk.slice(-8);
}

export function truncateTxid(txid: string): string {
  if (txid.length < 16) return txid;
  return txid.slice(0, 8) + '...' + txid.slice(-4);
}

export function formatOutpoint(txid: string, vout: number): string {
  return `${truncateTxid(txid)}:${vout}`;
}
