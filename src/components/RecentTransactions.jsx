import { useState } from 'react';
import './RecentTransactions.css';

const getCategoryIcon = (category) => {
  const icons = {
    'Food': '🍕',
    'Entertainment': '🎬',
    'Travel': '🚗'
  };
  return icons[category] || '📝';
};

export function RecentTransactions({ expenses, onEdit, onDelete }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  
  const totalPages = Math.ceil(expenses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentExpenses = expenses.slice(startIndex, startIndex + itemsPerPage);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="recent-transactions">
      <h2 className="section-title">Recent Transactions</h2>
      <div className="transactions-list">
        {currentExpenses.length === 0 ? (
          <div className="no-transactions">
            <p>No transactions yet. Add your first expense!</p>
          </div>
        ) : (
          currentExpenses.map((expense) => (
            <div key={expense.id} className="transaction-item">
              <div className="transaction-icon">
                {getCategoryIcon(expense.category)}
              </div>
              <div className="transaction-details">
                <span className="transaction-title">{expense.title}</span>
                <span className="transaction-date">{formatDate(expense.date)}</span>
              </div>
              <div className="transaction-amount">₹{expense.amount}</div>
              <div className="transaction-actions">
                <button 
                  className="edit-btn"
                  onClick={() => onEdit(expense)}
                  title="Edit"
                >
                  ✏️
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => onDelete(expense.id)}
                  title="Delete"
                >
                  ❌
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      {totalPages > 1 && (
        <div className="pagination">
          <button 
            className="page-btn"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            ←
          </button>
          <span className="current-page">{currentPage}</span>
          <button 
            className="page-btn"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
