import { truncatePubkey } from '../utils/format';
import type { HistoryEntry } from '../services/gameService';

interface GameHistoryProps {
  history: HistoryEntry[];
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export default function GameHistory({ history }: GameHistoryProps) {
  return (
    <div className="history">
      <h2 className="history-title">Throne History</h2>
      <div className="history-list">
        {history.map((entry) => (
          <div key={entry.round} className="history-row">
            <span className="history-round">#{entry.round}</span>
            <span className="history-king" title={entry.pubkey}>
              {truncatePubkey(entry.pubkey)}
            </span>
            <span className="history-value">{entry.value.toLocaleString()} sats</span>
            <span className="history-time">{timeAgo(entry.timestamp)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
