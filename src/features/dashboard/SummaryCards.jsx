import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAppContext } from '../../context/AppContext';
import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';

export default function SummaryCards() {
  const { transactions } = useAppContext();
  
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expenses;

  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      icon: <Wallet className="h-5 w-5" />,
      trend: "Current overall balance",
      iconBox: "bg-blue-500/10 text-blue-500"
    },
    {
      title: "Total Income",
      amount: income,
      icon: <ArrowUpRight className="h-5 w-5" />,
      trend: "Total earnings",
      iconBox: "bg-emerald-500/10 text-emerald-500"
    },
    {
      title: "Total Expenses",
      amount: expenses,
      icon: <ArrowDownRight className="h-5 w-5" />,
      trend: "Total spending",
      iconBox: "bg-rose-500/10 text-rose-500"
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((c, i) => (
        <Card key={i} className="hover:shadow-md transition-shadow duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{c.title}</CardTitle>
            <div className={`p-2 rounded-xl ${c.iconBox}`}>
              {c.icon}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${c.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {c.trend}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
