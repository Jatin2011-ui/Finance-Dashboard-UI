import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { LayoutDashboard, ReceiptText, PieChart, Menu, X, Moon, Sun, Shield, ShieldAlert, CreditCard } from 'lucide-react';

const DashboardLayout = ({ children }) => {
  const { theme, toggleTheme, role, setRole } = useAppContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="h-screen w-full flex bg-background text-foreground transition-colors duration-200 overflow-hidden font-sans">
      
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 bg-card border-r border-border w-64 transform transition-transform duration-300 z-50 lg:translate-x-0 lg:static lg:block ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-border">
          <div className="flex items-center gap-2">
            <CreditCard className="text-primary w-6 h-6" />
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-400">
              FinDash
            </span>
          </div>
          <button className="lg:hidden text-muted-foreground" onClick={toggleSidebar}>
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {/* Menu Items (mock active state for now) */}
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary/10 text-primary font-medium transition-colors">
            <LayoutDashboard size={20} />
            Overview
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <ReceiptText size={20} />
            Transactions
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <PieChart size={20} />
            Insights
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 border-b border-border bg-card">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-muted-foreground hover:text-foreground" onClick={toggleSidebar}>
              <Menu size={24} />
            </button>
            <h1 className="text-lg font-semibold sm:text-xl truncate">Financial Overview</h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Role Toggle */}
            <div className="flex items-center gap-1 bg-muted p-1 rounded-full border border-border">
              <button 
                onClick={() => setRole('viewer')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium transition-all ${role === 'viewer' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Shield size={14} />
                <span className="hidden sm:inline">Viewer</span>
              </button>
              <button 
                onClick={() => setRole('admin')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-medium transition-all ${role === 'admin' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <ShieldAlert size={14} />
                <span className="hidden sm:inline">Admin</span>
              </button>
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          {children}
        </main>
      </div>

    </div>
  );
};

export default DashboardLayout;
