import React from 'react';
import { AppProvider } from './context/AppContext';
import DashboardLayout from './components/layout/DashboardLayout';

import DashboardOverview from './features/dashboard/DashboardOverview';

function App() {
  return (
    <AppProvider>
      <DashboardLayout>
        <DashboardOverview />
      </DashboardLayout>
    </AppProvider>
  );
}

export default App;
