import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './ExpenseSummary.css';

export function ExpenseSummary({ totalExpenses, onAddExpense, expenses = [], isChartOnly = false }) {
  const categories = ['Food', 'Entertainment', 'Travel'];
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1'];
  
  // Calculate category totals
  const categoryData = categories.map((category, index) => {
    const total = expenses
      .filter(expense => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0);
    
    return {
      name: category,
      value: total,
      color: colors[index]
    };
  });

  const total = categoryData.reduce((sum, item) => sum + item.value, 0);

  // If it's chart only mode, just show the pie chart
  if (isChartOnly) {
    return (
      <div className="pie-chart-only">
        <div className="pie-chart">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        
        <div className="pie-legend">
          {categoryData.map((item, index) => (
            <div key={item.name} className="legend-item">
              <div 
                className="legend-color" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="legend-label">{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Regular expense summary card
  return (
    <div className="expense-summary-card">
      <div className="expense-info">
        <span className="expense-label">Expenses:</span>
        <span className="expense-amount">₹{totalExpenses}</span>
      </div>
      <button className="add-expense-btn" onClick={onAddExpense}>
        + Add Expense
      </button>
    </div>
  );
}
