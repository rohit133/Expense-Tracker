import { useState, useEffect } from 'react';
import { WalletBalance } from './WalletBalance';
import { ExpenseSummary } from './ExpenseSummary';
import { RecentTransactions } from './RecentTransactions';
import { TopExpenses } from './TopExpenses';
import { AddExpenseModal } from './AddExpenseModal';
import { AddBalanceModal } from './AddBalanceModal';
import { EditExpenseModal } from './EditExpenseModal';
import './ExpenseTracker.css';

export function ExpenseTracker() {
  const [walletBalance, setWalletBalance] = useState(5000);
  const [expenses, setExpenses] = useState([]);
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);
  const [showAddBalanceModal, setShowAddBalanceModal] = useState(false);
  const [showEditExpenseModal, setShowEditExpenseModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedBalance = localStorage.getItem('walletBalance');
    const savedExpenses = localStorage.getItem('expenses');
    
    if (savedBalance) {
      setWalletBalance(parseInt(savedBalance));
    }
    
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
  }, []);

  // Save data to localStorage whenever wallet balance or expenses change
  useEffect(() => {
    localStorage.setItem('walletBalance', walletBalance.toString());
  }, [walletBalance]);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expenseData) => {
    const newExpense = {
      id: Date.now(),
      ...expenseData,
      amount: parseFloat(expenseData.amount)
    };

    if (newExpense.amount > walletBalance) {
      alert('Insufficient wallet balance!');
      return;
    }

    setExpenses(prev => [...prev, newExpense]);
    setWalletBalance(prev => prev - newExpense.amount);
    setShowAddExpenseModal(false);
  };

  const addBalance = (amount) => {
    setWalletBalance(prev => prev + parseFloat(amount));
    setShowAddBalanceModal(false);
  };

  const editExpense = (expenseData) => {
    const oldExpense = expenses.find(exp => exp.id === editingExpense.id);
    const amountDifference = parseFloat(expenseData.amount) - oldExpense.amount;
    
    if (amountDifference > walletBalance) {
      alert('Insufficient wallet balance for this edit!');
      return;
    }

    setExpenses(prev => 
      prev.map(exp => 
        exp.id === editingExpense.id 
          ? { ...exp, ...expenseData, amount: parseFloat(expenseData.amount) }
          : exp
      )
    );
    
    setWalletBalance(prev => prev - amountDifference);
    setShowEditExpenseModal(false);
    setEditingExpense(null);
  };

  const deleteExpense = (expenseId) => {
    const expense = expenses.find(exp => exp.id === expenseId);
    setExpenses(prev => prev.filter(exp => exp.id !== expenseId));
    setWalletBalance(prev => prev + expense.amount);
  };

  const openEditModal = (expense) => {
    setEditingExpense(expense);
    setShowEditExpenseModal(true);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="expense-tracker">
      <h1 className="app-title">Expense Tracker</h1>
      
      <div className="dashboard">
        <div className="top-section">
          <WalletBalance 
            balance={walletBalance} 
            onAddIncome={() => setShowAddBalanceModal(true)}
          />
          <ExpenseSummary 
            totalExpenses={totalExpenses}
            onAddExpense={() => setShowAddExpenseModal(true)}
          />
          <div className="chart-card">
            <ExpenseSummary expenses={expenses} isChartOnly={true} />
          </div>
        </div>

        <div className="bottom-section">
          <RecentTransactions 
            expenses={expenses}
            onEdit={openEditModal}
            onDelete={deleteExpense}
          />
          <TopExpenses expenses={expenses} />
        </div>
      </div>

      {showAddExpenseModal && (
        <AddExpenseModal
          onClose={() => setShowAddExpenseModal(false)}
          onAdd={addExpense}
        />
      )}

      {showAddBalanceModal && (
        <AddBalanceModal
          onClose={() => setShowAddBalanceModal(false)}
          onAdd={addBalance}
        />
      )}

      {showEditExpenseModal && editingExpense && (
        <EditExpenseModal
          expense={editingExpense}
          onClose={() => {
            setShowEditExpenseModal(false);
            setEditingExpense(null);
          }}
          onEdit={editExpense}
        />
      )}
    </div>
  );
}
