import React, { useMemo } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { useAppContext } from '../../context/AppContext';
import { TrendingUp, AlertCircle, Award } from 'lucide-react';

export default function InsightsPanel() {
  const { transactions } = useAppContext();

  const insights = useMemo(() => {
    if (transactions.length === 0) return [];

    const expenses = transactions.filter(t => t.type === 'expense');
    
    // 1. Highest Spending Category
    const byCategory = {};
    expenses.forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    
    let highestCat = { name: 'N/A', amount: 0 };
    for (const [cat, amount] of Object.entries(byCategory)) {
      if (amount > highestCat.amount) highestCat = { name: cat, amount };
    }

    // 2. Largest Single Transaction
    let largestExpense = expenses.length > 0 ? expenses[0] : null;
    expenses.forEach(t => {
      if (t.amount > largestExpense.amount) largestExpense = t;
    });

    return [
      {
        title: "Top Spending Category",
        description: `You've spent the most on ${highestCat.name} ($${highestCat.amount.toLocaleString()}).`,
        icon: <TrendingUp className="h-5 w-5 text-rose-500" />,
        bgColor: "bg-rose-500/10 border-rose-500/20"
      },
      {
        title: "Largest Expense",
        description: largestExpense 
          ? `Your biggest single expense was "${largestExpense.title}" for $${largestExpense.amount.toLocaleString()}.` 
          : "No expenses recorded yet.",
        icon: <AlertCircle className="h-5 w-5 text-amber-500" />,
        bgColor: "bg-amber-500/10 border-amber-500/20"
      },
      {
        title: "Savings Health",
        description: "Keep tracking your income vs expenses here to secure your financial objectives.",
        icon: <Award className="h-5 w-5 text-emerald-500" />,
        bgColor: "bg-emerald-500/10 border-emerald-500/20"
      }
    ];
  }, [transactions]);

  return (
    <div className="grid gap-4 md:grid-cols-3 mt-6">
      {insights.map((insight, idx) => (
        <Card key={idx} className={`bg-gradient-to-br from-card to-muted/20 border-border shadow-sm`}>
          <CardContent className="p-6 flex items-start gap-4">
            <div className={`p-2.5 rounded-xl mt-1 border ${insight.bgColor}`}>
              {insight.icon}
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1">{insight.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {insight.description}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
