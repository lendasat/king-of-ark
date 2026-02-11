import { useCountdown } from '../hooks/useCountdown';
import { truncatePubkey } from '../utils/format';

export default function Throne({ game }) {
  const claimAt = game.lastStealTime + game.claimTimeout;
  const { minutes, seconds, expired } = useCountdown(claimAt);

  return (
    <div className="throne">
      <div className="throne-crown">&#9813;</div>
      <div className="throne-value">
        <span className="value-number">{game.throneValue.toLocaleString()}</span>
        <span className="value-unit">sats</span>
      </div>
      <div className="throne-king">
        <span className="king-label">Current King</span>
        <span className="king-pubkey" title={game.currentKing}>
          {truncatePubkey(game.currentKing)}
        </span>
      </div>
      <div className="throne-timer">
        {expired ? (
          <span className="timer-claimable">Claimable now!</span>
        ) : (
          <>
            <span className="timer-label">King can claim in</span>
            <span className="timer-value">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </>
        )}
      </div>
      <div className="throne-round">Round #{game.roundNumber}</div>
    </div>
  );
}
