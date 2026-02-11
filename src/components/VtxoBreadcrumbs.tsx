import { formatOutpoint } from '../utils/format';
import type { GameState, HistoryEntry } from '../services/gameService';

interface VtxoBreadcrumbsProps {
  history: HistoryEntry[];
  current: GameState;
}

const MAX_CRUMBS = 3;

export default function VtxoBreadcrumbs({ history, current }: VtxoBreadcrumbsProps) {
  // history is newest-first, we want oldest-first for the trail
  const ordered = history.slice().reverse();
  const showEllipsis = ordered.length > MAX_CRUMBS;
  const visible = showEllipsis ? ordered.slice(-MAX_CRUMBS) : ordered;

  return (
    <div className="breadcrumbs">
      {showEllipsis && <span className="breadcrumb-ellipsis">...</span>}
      {visible.map((entry) => (
        <span key={entry.txid} className="breadcrumb" title={`${entry.txid}:${entry.vout}`}>
          <span className="breadcrumb-outpoint">{formatOutpoint(entry.txid, entry.vout)}</span>
          <span className="breadcrumb-value">{entry.value} sats</span>
          <span className="breadcrumb-arrow">&rarr;</span>
        </span>
      ))}
      <span className="breadcrumb breadcrumb-current" title={`${current.txid}:${current.vout}`}>
        <span className="breadcrumb-outpoint">{formatOutpoint(current.txid, current.vout)}</span>
        <span className="breadcrumb-value">{current.value} sats</span>
      </span>
    </div>
  );
}
