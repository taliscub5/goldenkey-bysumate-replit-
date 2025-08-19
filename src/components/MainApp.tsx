import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ModernSidebar } from './ModernSidebar';
import { ModernTopBar } from './ModernTopBar';
import { Dashboard } from '../pages/Dashboard';
import { WalletPage } from '../pages/WalletPage';
import { TransactionsPage } from '../pages/TransactionsPage';
import { ExchangePage } from '../pages/ExchangePage';
import { VIPZone } from '../pages/VIPPage';
import { SettingsPage } from '../pages/SettingsPage';
import { ProfilePage } from '../pages/ProfilePage';
import { CardsPage } from '../pages/CardsPage';
import { PaymentsPage } from '../pages/PaymentsPage';
import { CryptoPage } from '../pages/CryptoPage';
import { LoansPage } from '../pages/LoansPage';
import { GamesPage } from '../pages/GamesPage';
import { SupportPage } from '../pages/SupportPage';
import { BitcoinRequestsPage } from '../pages/BitcoinRequestsPage';
import { QRPaymentsPage } from '../pages/QRPaymentsPage';
import { QuickActionsPage } from '../pages/QuickActionsPage';
import { FeedbackPage } from '../pages/FeedbackPage';
import { ReferralPage } from '../pages/ReferralPage';
import { ChatBot } from './chatbot';

export const MainApp: React.FC = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'wallet':
        return <WalletPage />;
      case 'transactions':
        return <TransactionsPage />;
      case 'investments':
        return <ExchangePage />;
      case 'vip':
        return <VIPZone />;
      case 'settings':
        return <SettingsPage />;
      case 'profile':
        return <ProfilePage />;
      case 'cards':
        return <CardsPage />;
      case 'payments':
        return <PaymentsPage />;
      case 'crypto':
        return <CryptoPage />;
      case 'loans':
        return <LoansPage />;
      case 'games':
        return <GamesPage />;
      case 'support':
        return <SupportPage />;
      case 'bitcoin-requests':
        return <BitcoinRequestsPage />;
      case 'qr-payments':
        return <QRPaymentsPage />;
      case 'quick-actions':
        return <QuickActionsPage />;
      case 'vip-quick-actions':
        return <QuickActionsPage />;
      case 'feedback-page':
        return <FeedbackPage />;
      case 'treasure-game':
        return <GamesPage />;
      case 'referral':
        return <ReferralPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="flex h-screen overflow-hidden">
        {/* Modern Sidebar */}
        <ModernSidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Modern Top Bar */}
          <ModernTopBar />

          {/* Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-4 max-w-6xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSection}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>

      {/* ChatBot */}
      <ChatBot />
    </div>
  );
};