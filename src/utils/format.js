export function truncatePubkey(pk) {
  if (!pk || pk.length < 16) return pk || '—';
  return pk.slice(0, 8) + '...' + pk.slice(-8);
}
