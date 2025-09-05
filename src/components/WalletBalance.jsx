import './WalletBalance.css';

export function WalletBalance({ balance, onAddIncome }) {
  return (
    <div className="wallet-balance-card">
      <div className="balance-info">
        <span className="balance-label">Wallet Balance:</span>
        <span className="balance-amount">₹{balance}</span>
      </div>
      <button className="add-income-btn" onClick={onAddIncome}>
        + Add Income
      </button>
    </div>
  );
}
