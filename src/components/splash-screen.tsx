import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useLanguage } from './language-provider';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const { t } = useLanguage();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34D399] to-[#3B82F6] flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-8">
        {/* Logo */}
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl mx-auto">
          <div className="w-16 h-16 bg-gradient-to-br from-[#34D399] to-[#3B82F6] rounded-2xl flex items-center justify-center">
            <span className="text-white text-2xl">₹</span>
          </div>
        </div>

        {/* App Name */}
        <div className="space-y-2">
          <h1 className="text-white text-3xl font-semibold">ExpenseTracker</h1>
          <p className="text-white/80 text-lg">{t('welcome')}</p>
        </div>

        {/* Background Image */}
        <div className="relative w-full max-w-sm mx-auto">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1665888111461-6c98379622ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBydXBlZSUyMGNvaW5zJTIwd2FsbGV0JTIwZmluYW5jaWFsfGVufDF8fHx8MTc1ODczMzcyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Indian financial context"
            className="w-full h-48 object-cover rounded-2xl opacity-20"
          />
        </div>

        {/* Loading indicator */}
        <div className="flex justify-center">
          <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
};