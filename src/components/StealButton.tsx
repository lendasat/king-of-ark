interface StealButtonProps {
  throneValue: number;
  onSteal: (bidAmount: number) => void;
}

export default function StealButton({ throneValue, onSteal }: StealButtonProps) {
  const minBid = Math.ceil(throneValue * 1.1);

  return (
    <div className="steal-section">
      <button className="steal-button" onClick={() => onSteal(minBid)}>
        Steal the Throne
        <span className="steal-cost">{minBid.toLocaleString()} sats</span>
      </button>
      <div className="steal-info">
        <span>Min bid: {minBid.toLocaleString()} sats</span>
        <span className="steal-separator">|</span>
        <span>+{(minBid - throneValue).toLocaleString()} sats premium</span>
      </div>
    </div>
  );
}
