import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import './TopExpenses.css';

export function TopExpenses({ expenses }) {
  const categories = ['Food', 'Entertainment', 'Travel'];
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1'];
  
  // Calculate category totals
  const categoryData = categories.map((category, index) => {
    const total = expenses
      .filter(expense => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0);
    
    return {
      name: category,
      amount: total,
      color: colors[index]
    };
  }).sort((a, b) => b.amount - a.amount);

  const maxAmount = Math.max(...categoryData.map(item => item.amount));

  return (
    <div className="top-expenses">
      <h2 className="section-title">Top Expenses</h2>
      <div className="bar-chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={categoryData} layout="horizontal">
            <XAxis type="number" hide />
            <YAxis 
              type="category" 
              dataKey="name" 
              width={80}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />
            <Bar 
              dataKey="amount" 
              radius={[0, 4, 4, 0]}
              maxBarSize={30}
            >
              {categoryData.map((entry, index) => (
                <Bar 
                  key={`bar-${index}`} 
                  fill={entry.color}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
