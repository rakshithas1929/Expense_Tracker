import React, { useState } from 'react';
import { LanguageProvider } from './components/language-provider';
import { SplashScreen } from './components/splash-screen';
import { LoginScreen } from './components/auth/login-screen';
import { SignUpScreen } from './components/auth/signup-screen';
import { ForgotPasswordScreen } from './components/auth/forgot-password-screen';
import { Dashboard } from './components/dashboard/dashboard';
import { AddTransaction } from './components/transactions/add-transaction';
import { BankAccounts } from './components/bank-accounts';
import { Settings } from './components/settings';
import { VoiceChatbot } from './components/voice-chatbot';
import { GroupTracking } from './components/group-tracking';
import { EmergencyAlerts } from './components/emergency-alerts';
import { OneButtonMode } from './components/one-button-mode';
import { MonthlyReport } from './components/reports/monthly-report';
import { Toaster } from './components/ui/sonner';

type Screen = 
  | 'splash' 
  | 'login' 
  | 'signup' 
  | 'forgot-password' 
  | 'dashboard' 
  | 'add-transaction' 
  | 'bank-accounts' 
  | 'settings'
  | 'group-tracking'
  | 'emergency-alerts'
  | 'reports';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isOneButtonMode, setIsOneButtonMode] = useState(false);

  // Navigation handlers
  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    navigateTo('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigateTo('login');
  };

  const handleSplashComplete = () => {
    if (isAuthenticated) {
      navigateTo('dashboard');
    } else {
      navigateTo('login');
    }
  };

  const handleSaveTransaction = (transaction: any) => {
    // In a real app, this would save to a database
    console.log('Saving transaction:', transaction);
    // You could show a toast notification here
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={handleSplashComplete} />;
      
      case 'login':
        return (
          <LoginScreen
            onLogin={handleLogin}
            onSignUp={() => navigateTo('signup')}
            onForgotPassword={() => navigateTo('forgot-password')}
          />
        );
      
      case 'signup':
        return (
          <SignUpScreen
            onSignUp={handleLogin}
            onLogin={() => navigateTo('login')}
          />
        );
      
      case 'forgot-password':
        return (
          <ForgotPasswordScreen
            onBack={() => navigateTo('login')}
            onResetSent={() => navigateTo('login')}
          />
        );
      
      case 'dashboard':
        return (
          <Dashboard
            onAddTransaction={() => navigateTo('add-transaction')}
            onBankAccounts={() => navigateTo('bank-accounts')}
            onSettings={() => navigateTo('settings')}
            onGroupTracking={() => navigateTo('group-tracking')}
            onEmergencyAlerts={() => navigateTo('emergency-alerts')}
            onOneButtonMode={() => setIsOneButtonMode(true)}
            onReports={() => navigateTo('reports')}
          />
        );
      
      case 'add-transaction':
        return (
          <AddTransaction
            onBack={() => navigateTo('dashboard')}
            onSave={handleSaveTransaction}
          />
        );
      
      case 'bank-accounts':
        return (
          <BankAccounts
            onBack={() => navigateTo('dashboard')}
          />
        );
      
      case 'settings':
        return (
          <Settings
            onBack={() => navigateTo('dashboard')}
            onLogout={handleLogout}
          />
        );
      
      case 'group-tracking':
        return (
          <GroupTracking
            onBack={() => navigateTo('dashboard')}
          />
        );
      
      case 'emergency-alerts':
        return (
          <EmergencyAlerts
            onBack={() => navigateTo('dashboard')}
          />
        );
      
      case 'reports':
        return (
          <MonthlyReport
            onBack={() => navigateTo('dashboard')}
          />
        );
      
      default:
        return <SplashScreen onComplete={handleSplashComplete} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-50">
        {renderCurrentScreen()}
        
        {/* Voice Chatbot - Only show when authenticated and not on auth screens */}
        {isAuthenticated && !['splash', 'login', 'signup', 'forgot-password'].includes(currentScreen) && !isOneButtonMode && (
          <VoiceChatbot 
            isOpen={isChatbotOpen} 
            onToggle={() => setIsChatbotOpen(!isChatbotOpen)} 
          />
        )}
        
        {/* One Button Mode - Accessibility overlay */}
        <OneButtonMode
          isActive={isOneButtonMode}
          onToggle={() => setIsOneButtonMode(!isOneButtonMode)}
          onNavigate={navigateTo}
          currentScreen={currentScreen}
        />
        
        {/* Toast notifications */}
        <Toaster />
      </div>
    </LanguageProvider>
  );
}