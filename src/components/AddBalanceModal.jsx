import { useState } from 'react';
import './Modal.css';

export function AddBalanceModal({ onClose, onAdd }) {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!amount || parseFloat(amount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    
    onAdd(amount);
    setAmount('');
    setError('');
  };

  const handleChange = (e) => {
    setAmount(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content balance-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Add Balance</h2>
        
        <form onSubmit={handleSubmit} className="balance-form">
          <div className="form-group">
            <input
              type="number"
              placeholder="Income Amount"
              value={amount}
              onChange={handleChange}
              className={error ? 'error' : ''}
              min="0"
              step="0.01"
            />
            {error && <span className="error-text">{error}</span>}
          </div>
          
          <div className="modal-actions">
            <button type="submit" className="add-btn">
              Add Balance
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
