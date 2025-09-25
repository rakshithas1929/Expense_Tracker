import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'hi' | 'kn' | 'te' | 'ta' | 'mr' | 'bn' | 'ml' | 'gu' | 'pa' | 'or' | 'as';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    welcome: 'Welcome to ExpenseTracker',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    forgotPassword: 'Forgot Password?',
    login: 'Login',
    register: 'Register',
    name: 'Name',
    phone: 'Phone Number',
    dashboard: 'Dashboard',
    addTransaction: 'Add Transaction',
    bankAccounts: 'Bank Accounts',
    settings: 'Settings',
    profile: 'Profile',
    totalExpenses: 'Total Expenses',
    budget: 'Budget',
    safe: 'Safe',
    warning: 'Approaching Limit',
    danger: 'Exceeded Budget',
    food: 'Food',
    transport: 'Transport',
    bills: 'Bills',
    shopping: 'Shopping',
    entertainment: 'Entertainment',
    healthcare: 'Healthcare',
    education: 'Education',
    others: 'Others',
    amount: 'Amount',
    category: 'Category',
    description: 'Description',
    save: 'Save',
    cancel: 'Cancel',
    chatbot: 'Voice Assistant',
    language: 'Language',
    notifications: 'Notifications',
    voiceInput: 'Voice Input',
    imageCapture: 'Image Capture',
    recentTransactions: 'Recent Transactions'
  },
  hi: {
    welcome: 'एक्सपेंस ट्रैकर में आपका स्वागत है',
    signIn: 'साइन इन',
    signUp: 'साइन अप',
    email: 'ईमेल',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    forgotPassword: 'पासवर्ड भूल गए?',
    login: 'लॉगिन',
    register: 'रजिस्टर',
    name: 'नाम',
    phone: 'फोन नंबर',
    dashboard: 'डैशबोर्ड',
    addTransaction: 'लेन-देन जोड़ें',
    bankAccounts: 'बैंक खाते',
    settings: 'सेटिंग्स',
    profile: 'प्रोफाइल',
    totalExpenses: 'कुल खर्च',
    budget: 'बजट',
    safe: 'सुरक्षित',
    warning: 'सीमा के पास',
    danger: 'बजट पार',
    food: 'खाना',
    transport: 'परिवहन',
    bills: 'बिल',
    shopping: 'खरीदारी',
    entertainment: 'मनोरंजन',
    healthcare: 'स्वास्थ्य',
    education: 'शिक्षा',
    others: 'अन्य',
    amount: 'राशि',
    category: 'श्रेणी',
    description: 'विवरण',
    save: 'सेव',
    cancel: 'रद्द',
    chatbot: 'वॉयस असिस्टेंट',
    language: 'भाषा',
    notifications: 'सूचनाएं',
    voiceInput: 'वॉयस इनपुट',
    imageCapture: 'इमेज कैप्चर',
    recentTransactions: 'हाल के लेन-देन'
  },
  kn: {
    welcome: 'ಎಕ್ಸ್‌ಪೆನ್ಸ್ ಟ್ರ್ಯಾಕರ್‌ಗೆ ಸ್ವಾಗತ',
    signIn: 'ಸೈನ್ ಇನ್',
    signUp: 'ಸೈನ್ ಅಪ್',
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    confirmPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಖಚಿತಪಡಿಸಿ',
    forgotPassword: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?',
    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    name: 'ಹೆಸರು',
    phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    addTransaction: 'ವ್ಯವಹಾರ ಸೇರಿಸಿ',
    bankAccounts: 'ಬ್ಯಾಂಕ್ ಖಾತೆಗಳು',
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    profile: 'ಪ್ರೊಫೈಲ್',
    totalExpenses: 'ಒಟ್ಟು ಖರ್ಚುಗಳು',
    budget: 'ಬಜೆಟ್',
    safe: 'ಸುರಕ್ಷಿತ',
    warning: 'ಮಿತಿ ಸಮೀಪ',
    danger: 'ಬಜೆಟ್ ಮೀರಿದೆ',
    food: 'ಆಹಾರ',
    transport: 'ಸಾರಿಗೆ',
    bills: 'ಬಿಲ್‌ಗಳು',
    shopping: 'ಶಾಪಿಂಗ್',
    entertainment: 'ಮನರಂಜನೆ',
    healthcare: 'ಆರೋಗ್ಯ',
    education: 'ಶಿಕ್ಷಣ',
    others: 'ಇತರೆ',
    amount: 'ಮೊತ್ತ',
    category: 'ವರ್ಗ',
    description: 'ವಿವರಣೆ',
    save: 'ಸೇವ್',
    cancel: 'ರದ್ದು',
    chatbot: 'ವಾಯ್ಸ್ ಅಸಿಸ್ಟೆಂಟ್',
    language: 'ಭಾಷೆ',
    notifications: 'ಸೂಚನೆಗಳು',
    voiceInput: 'ವಾಯ್ಸ್ ಇನ್‌ಪುಟ್',
    imageCapture: 'ಇಮೇಜ್ ಕ್ಯಾಪ್ಚರ್',
    recentTransactions: 'ಇತ್ತೀಚಿನ ವ್ಯವಹಾರಗಳು'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};