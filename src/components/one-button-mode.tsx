import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Check, X, Volume2, VolumeX, RotateCcw, Home, Plus, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { useLanguage } from './language-provider';
import { motion, AnimatePresence } from 'motion/react';

interface MenuItem {
  id: string;
  label: string;
  action: () => void;
  icon?: React.ReactNode;
  description?: string;
  isEnabled?: boolean;
}

interface OneButtonModeProps {
  isActive: boolean;
  onToggle: () => void;
  onNavigate: (screen: string) => void;
  currentScreen: string;
}

export function OneButtonMode({ isActive, onToggle, onNavigate, currentScreen }: OneButtonModeProps) {
  const { t, language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [cycleSpeed, setCycleSpeed] = useState(2000); // ms between items
  const intervalRef = useRef<NodeJS.Timeout>();
  const audioContextRef = useRef<AudioContext>();

  // Initialize menu items based on current screen
  useEffect(() => {
    const items: MenuItem[] = [];
    
    if (currentScreen === 'dashboard') {
      items.push(
        {
          id: 'add-expense',
          label: t('Add Expense'),
          action: () => onNavigate('add-transaction'),
          icon: <Plus className="w-6 h-6" />,
          description: t('Add a new expense entry'),
          isEnabled: true
        },
        {
          id: 'view-budget',
          label: t('View Budget'),
          action: () => speakBudgetStatus(),
          icon: <Eye className="w-6 h-6" />,
          description: t('Check your budget status'),
          isEnabled: true
        },
        {
          id: 'bank-accounts',
          label: t('Bank Accounts'),
          action: () => onNavigate('bank-accounts'),
          icon: <Home className="w-6 h-6" />,
          description: t('Manage bank accounts'),
          isEnabled: true
        },
        {
          id: 'reports',
          label: t('Monthly Reports'),
          action: () => onNavigate('reports'),
          icon: <ArrowRight className="w-6 h-6" />,
          description: t('View expenditure reports'),
          isEnabled: true
        },
        {
          id: 'settings',
          label: t('Settings'),
          action: () => onNavigate('settings'),
          icon: <ArrowRight className="w-6 h-6" />,
          description: t('App settings'),
          isEnabled: true
        }
      );
    } else {
      items.push(
        {
          id: 'back',
          label: t('Go Back'),
          action: () => onNavigate('dashboard'),
          icon: <ArrowLeft className="w-6 h-6" />,
          description: t('Return to previous screen'),
          isEnabled: true
        }
      );
    }

    // Common items
    items.push(
      {
        id: 'voice-toggle',
        label: voiceEnabled ? t('Disable Voice') : t('Enable Voice'),
        action: () => setVoiceEnabled(!voiceEnabled),
        icon: voiceEnabled ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />,
        description: t('Toggle voice announcements'),
        isEnabled: true
      },
      {
        id: 'speed',
        label: t('Change Speed'),
        action: () => cycleThroughSpeeds(),
        icon: <RotateCcw className="w-6 h-6" />,
        description: t('Adjust cycling speed'),
        isEnabled: true
      },
      {
        id: 'exit',
        label: t('Exit One Button Mode'),
        action: () => onToggle(),
        icon: <X className="w-6 h-6" />,
        description: t('Return to normal mode'),
        isEnabled: true
      }
    );

    setMenuItems(items);
    setCurrentIndex(0);
  }, [currentScreen, voiceEnabled, t, onNavigate, onToggle]);

  // Auto-advance through menu items
  useEffect(() => {
    if (!isActive || !autoAdvance || isSelectMode) return;

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % menuItems.length;
        if (voiceEnabled) {
          speakItem(menuItems[nextIndex]);
        }
        return nextIndex;
      });
    }, cycleSpeed);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, autoAdvance, isSelectMode, cycleSpeed, menuItems, voiceEnabled]);

  // Voice announcements
  const speakItem = (item: MenuItem) => {
    if (!voiceEnabled || !item) return;

    const text = `${item.label}. ${item.description || ''}`;
    
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel(); // Cancel any ongoing speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      speechSynthesis.speak(utterance);
    }
  };

  const speakBudgetStatus = () => {
    const budgetText = language === 'hi'
      ? 'आपका मासिक बजट साठ हज़ार रुपये है। अब तक पैंतालीस हज़ार छः सौ रुपये खर्च किए। चौदह हज़ार चार सौ रुपये बचे हैं।'
      : 'Your monthly budget is sixty thousand rupees. You have spent forty five thousand six hundred rupees so far. Fourteen thousand four hundred rupees remaining.';
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(budgetText);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      speechSynthesis.speak(utterance);
    }
  };

  const cycleThroughSpeeds = () => {
    const speeds = [3000, 2000, 1500, 1000]; // Different cycle speeds
    const currentSpeedIndex = speeds.indexOf(cycleSpeed);
    const nextSpeed = speeds[(currentSpeedIndex + 1) % speeds.length];
    setCycleSpeed(nextSpeed);
    
    const speedText = language === 'hi'
      ? `गति ${nextSpeed === 1000 ? 'तेज़' : nextSpeed === 3000 ? 'धीमी' : 'मध्यम'} में बदली गई`
      : `Speed changed to ${nextSpeed === 1000 ? 'fast' : nextSpeed === 3000 ? 'slow' : 'medium'}`;
    
    if (voiceEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(speedText);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      speechSynthesis.speak(utterance);
    }
  };

  // Handle button press (can be any input - click, space, enter, external switch)
  const handleButtonPress = () => {
    if (!isActive) return;

    if (!isSelectMode) {
      // Enter selection mode
      setIsSelectMode(true);
      setAutoAdvance(false);
      
      if (voiceEnabled) {
        const text = language === 'hi'
          ? `${menuItems[currentIndex]?.label} चुना गया। पुष्टि के लिए फिर से दबाएं या रद्द करने के लिए प्रतीक्षा करें।`
          : `${menuItems[currentIndex]?.label} selected. Press again to confirm or wait to cancel.`;
        
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
          speechSynthesis.speak(utterance);
        }
      }

      // Auto-cancel selection after 3 seconds
      setTimeout(() => {
        if (isSelectMode) {
          setIsSelectMode(false);
          setAutoAdvance(true);
        }
      }, 3000);
    } else {
      // Confirm selection
      const selectedItem = menuItems[currentIndex];
      if (selectedItem?.isEnabled) {
        selectedItem.action();
        setIsSelectMode(false);
        setAutoAdvance(true);
      }
    }
  };

  // Keyboard and accessibility support
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (!isActive) return;
      
      switch (event.key) {
        case ' ':
        case 'Enter':
          event.preventDefault();
          handleButtonPress();
          break;
        case 'Escape':
          if (isSelectMode) {
            setIsSelectMode(false);
            setAutoAdvance(true);
          } else {
            onToggle();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isActive, isSelectMode, onToggle]);

  // Initial voice announcement when activated
  useEffect(() => {
    if (isActive && voiceEnabled && menuItems.length > 0) {
      const welcomeText = language === 'hi'
        ? 'वन बटन मोड सक्रिय। कोई भी बटन दबाकर मेनू आइटम चुनें। आइटम स्वयं बदलते रहेंगे।'
        : 'One button mode activated. Press any button to select menu items. Items will cycle automatically.';
      
      setTimeout(() => {
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(welcomeText);
          utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
          speechSynthesis.speak(utterance);
        }
      }, 500);
    }
  }, [isActive, voiceEnabled, language]);

  if (!isActive) {
    return null;
  }

  const currentItem = menuItems[currentIndex];

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-4 border-blue-500 shadow-2xl">
        <CardHeader className="text-center bg-gradient-to-r from-blue-500 to-purple-500 text-white">
          <CardTitle className="flex items-center justify-center gap-2">
            <Volume2 className="w-6 h-6" />
            {t('One Button Mode')}
          </CardTitle>
          <p className="text-sm opacity-90">
            {language === 'hi' 
              ? 'कोई भी बटन दबाकर चुनें' 
              : 'Press any button to select'
            }
          </p>
        </CardHeader>
        
        <CardContent className="p-6">
          {/* Current item display */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`text-center p-6 rounded-lg border-2 transition-all ${
                isSelectMode 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-blue-500 bg-blue-50'
              }`}
            >
              {currentItem && (
                <>
                  <div className="flex justify-center mb-4">
                    <div className={`p-4 rounded-full ${
                      isSelectMode ? 'bg-green-500' : 'bg-blue-500'
                    } text-white`}>
                      {currentItem.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl mb-2 text-gray-900">
                    {currentItem.label}
                  </h3>
                  
                  {currentItem.description && (
                    <p className="text-sm text-gray-600 mb-4">
                      {currentItem.description}
                    </p>
                  )}
                  
                  <div className="flex justify-center gap-2">
                    <Badge variant={isSelectMode ? 'default' : 'secondary'}>
                      {isSelectMode 
                        ? (language === 'hi' ? 'चयनित' : 'Selected')
                        : (language === 'hi' ? 'सक्रिय' : 'Active')
                      }
                    </Badge>
                    
                    <Badge variant="outline">
                      {currentIndex + 1} / {menuItems.length}
                    </Badge>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Progress indicator */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                {language === 'hi' ? 'प्रगति' : 'Progress'}
              </span>
              <span className="text-sm text-gray-600">
                {Math.round((currentIndex / (menuItems.length - 1)) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / menuItems.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">
              {language === 'hi' ? 'निर्देश:' : 'Instructions:'}
            </h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• {language === 'hi' 
                ? 'आइटम अपने आप बदलते रहेंगे' 
                : 'Items will cycle automatically'
              }</li>
              <li>• {language === 'hi' 
                ? 'चुनने के लिए किसी भी बटन को दबाएं' 
                : 'Press any button to select'
              }</li>
              <li>• {language === 'hi' 
                ? 'पुष्टि के लिए फिर से दबाएं' 
                : 'Press again to confirm'
              }</li>
              <li>• {language === 'hi' 
                ? 'ESC दबाकर बाहर निकलें' 
                : 'Press ESC to exit'
              }</li>
            </ul>
          </div>

          {/* Big button for touch/click */}
          <Button
            onClick={handleButtonPress}
            className={`w-full mt-6 h-16 text-lg ${
              isSelectMode
                ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700'
                : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'
            } text-white border-0 shadow-lg`}
          >
            {isSelectMode ? (
              <>
                <Check className="w-6 h-6 mr-2" />
                {language === 'hi' ? 'पुष्टि करें' : 'Confirm'}
              </>
            ) : (
              <>
                <ArrowDown className="w-6 h-6 mr-2" />
                {language === 'hi' ? 'चुनें' : 'Select'}
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}