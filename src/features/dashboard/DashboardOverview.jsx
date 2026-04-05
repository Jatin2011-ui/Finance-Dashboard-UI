import React from 'react';
import SummaryCards from './SummaryCards';
import Visualizations from './Visualizations';
import TransactionList from '../transactions/TransactionList';
import InsightsPanel from '../insights/InsightsPanel';

export default function DashboardOverview() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="text-muted-foreground mt-1">Here's a summary of your financial activity.</p>
      </div>

      <SummaryCards />
      
      <Visualizations />

      <InsightsPanel />

      <TransactionList />
    </div>
  );
}
