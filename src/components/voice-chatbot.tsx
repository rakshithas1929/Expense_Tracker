import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

import { useLanguage } from './language-provider';
import { 
  MessageCircle, 
  Mic, 
  Send, 
  X, 
  Volume2, 
  VolumeX,
  Minimize2,
  Maximize2,
  Camera,
  Image,
  Upload,
  Receipt,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isVoice?: boolean;
  hasImage?: boolean;
  imageUrl?: string;
  extractedData?: {
    amount?: number;
    vendor?: string;
    category?: string;
    date?: string;
  };
}

interface VoiceChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const VoiceChatbot: React.FC<VoiceChatbotProps> = ({ isOpen, onToggle }) => {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Enhanced bot responses with voice commands and image recognition
  const getBotResponse = (userMessage: string, extractedData?: any): string => {
    const message = userMessage.toLowerCase();
    
    // Voice commands for adding expenses
    if (message.includes('add expense') || message.includes('log expense') || 
        message.includes('खर्च जोड़') || message.includes('व्यय जोड़')) {
      return language === 'hi' 
        ? 'खर्च जोड़ने के लिए कहें: "₹500 खाना पर खर्च किया" या "₹2000 मेडिकल बिल"'
        : 'To add an expense, say: "Spent ₹500 on food" or "₹2000 medical bill"';
    }
    
    // Voice commands for editing expenses  
    if (message.includes('edit expense') || message.includes('change expense') ||
        message.includes('खर्च बदल') || message.includes('संपादन')) {
      return language === 'hi'
        ? 'पिछला खर्च बदलने के लिए कहें: "पिछला खर्च ₹300 करें" या "श्रेणी बदलकर परिवहन करें"'
        : 'To edit expense, say: "Change last expense to ₹300" or "Change category to transport"';
    }
    
    // Voice commands for budget checking
    if (message.includes('check budget') || message.includes('budget status') ||
        message.includes('बजट चेक') || message.includes('बजट स्थिति')) {
      return language === 'hi'
        ? 'आपका मासिक बजट ₹60,000 है। खर्च ₹45,600 (76%)। बचे ₹14,400। खाना: ₹15,000, बिल: ₹12,000'
        : 'Monthly budget: ₹60,000. Spent: ₹45,600 (76%). Remaining: ₹14,400. Top: Food ₹15,000, Bills ₹12,000';
    }
    
    // Receipt/image processing response
    if (extractedData) {
      const { amount, vendor, category, date } = extractedData;
      return language === 'hi'
        ? `रसीद प्रोसेस की गई! राशि: ₹${amount}, विक्रेता: ${vendor}, श्रेणी: ${category}। क्या यह सही है?`
        : `Receipt processed! Amount: ₹${amount}, Vendor: ${vendor}, Category: ${category}. Is this correct?`;
    }
    
    // Expense pattern recognition
    if (message.includes('spent') || message.includes('paid') || 
        message.match(/₹\d+/) || message.includes('खर्च')) {
      const amountMatch = message.match(/₹?(\d+)/);
      const amount = amountMatch ? amountMatch[1] : '0';
      
      let category = 'Other';
      if (message.includes('food') || message.includes('खाना')) category = 'Food';
      else if (message.includes('transport') || message.includes('यात्रा')) category = 'Transport';
      else if (message.includes('bill') || message.includes('बिल')) category = 'Bills';
      
      return language === 'hi'
        ? `₹${amount} का खर्च ${category} श्रेणी में जोड़ा गया। आपका बजट अपडेट कर दिया गया है।`
        : `Added ₹${amount} expense in ${category} category. Your budget has been updated.`;
    }
    
    // Group expense commands
    if (message.includes('group expense') || message.includes('split bill') ||
        message.includes('समूह खर्च') || message.includes('बिल बांटें')) {
      return language === 'hi'
        ? 'समूह खर्च के लिए कहें: "₹1200 का बिल 3 लोगों में बांटें" या "पार्टी खर्च ₹5000"'
        : 'For group expenses, say: "Split ₹1200 bill among 3 people" or "Party expense ₹5000"';
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('namaste')) {
      return language === 'hi'
        ? 'नमस्ते! मैं आपका AI वित्त सहायक हूँ। आप बोलकर खर्च जोड़ सकते हैं, रसीद स्कैन कर सकते हैं, या बजट चेक कर सकते हैं।'
        : 'Hello! I am your AI finance assistant. You can add expenses by voice, scan receipts, or check your budget.';
    }
    
    return language === 'hi'
      ? 'मैं समझ नहीं पाया। कहें: "खर्च जोड़ें", "बजट चेक करें", या रसीद की फोटो भेजें।'
      : 'I didn\'t understand. Try: "Add expense", "Check budget", or send a receipt photo.';
  };

  const handleSendMessage = (text: string, isVoice = false, imageData?: any) => {
    if (!text.trim() && !imageData) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text || 'Sent an image',
      sender: 'user',
      timestamp: new Date(),
      isVoice,
      hasImage: !!imageData,
      imageUrl: imageData?.url,
      extractedData: imageData?.extractedData
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot response after a delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(text, imageData?.extractedData),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      
      // Simulate text-to-speech for bot responses
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(botResponse.text);
        utterance.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        speechSynthesis.speak(utterance);
      }
    }, imageData ? 2000 : 1000);
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsListening(true);
      
      // Enhanced voice recognition simulation with various commands
      setTimeout(() => {
        setIsListening(false);
        const voiceCommands = language === 'hi' ? [
          'आज मैंने ₹500 खाने पर खर्च किया',
          'बजट चेक करें', 
          '₹200 परिवहन में खर्च जोड़ें',
          'पिछला खर्च ₹300 में बदलें',
          'इस महीने का खर्च दिखाएं'
        ] : [
          'I spent ₹500 on food today',
          'Check my budget status',
          'Add ₹200 transport expense', 
          'Change last expense to ₹300',
          'Show this month\'s expenses'
        ];
        
        const randomCommand = voiceCommands[Math.floor(Math.random() * voiceCommands.length)];
        handleSendMessage(randomCommand, true);
      }, 2000);
    } else {
      alert('Voice recognition not supported in this browser');
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsProcessingImage(true);
      
      // Simulate image processing and OCR
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        
        // Mock OCR extraction from receipt
        setTimeout(() => {
          const extractedData = {
            amount: Math.floor(Math.random() * 1000) + 100,
            vendor: ['Swiggy', 'Zomato', 'Big Bazaar', 'DMart', 'Reliance Fresh'][Math.floor(Math.random() * 5)],
            category: ['Food', 'Groceries', 'Shopping', 'Bills'][Math.floor(Math.random() * 4)],
            date: new Date().toLocaleDateString()
          };
          
          handleSendMessage('', false, { url: imageUrl, extractedData });
          setIsProcessingImage(false);
        }, 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = () => {
    // In a real app, this would access device camera
    if (fileInputRef.current) {
      fileInputRef.current.setAttribute('capture', 'environment');
      fileInputRef.current.click();
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      // Initial greeting message
      const greeting: Message = {
        id: 'initial',
        text: language === 'hi'
          ? 'नमस्ते! मैं आपका AI वित्त सहायक हूँ। आप मुझसे खर्च जोड़ने, बजट की जांच या वित्तीय रिपोर्ट के बारे में पूछ सकते हैं।'
          : 'Hello! I am your AI finance assistant. You can ask me to add expenses, check budget, or get financial reports.',
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages([greeting]);
    }
  }, [isOpen, language]);

  // Floating chatbot button
  if (!isOpen) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          onClick={onToggle}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-[#34D399] to-[#3B82F6] hover:from-[#10B981] hover:to-[#2563EB] text-white shadow-lg border-0 relative"
        >
          <MessageCircle className="w-6 h-6" />
          {/* Notification pulse animation */}
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 bg-white rounded-full"
            />
          </div>
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <Card className={`w-80 ${isMinimized ? 'h-16' : 'h-96'} shadow-2xl border-0 bg-white overflow-hidden transition-all duration-300`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-[#34D399] to-[#3B82F6] p-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-medium">{t('chatbot')}</h3>
              <p className="text-xs text-white/80">
                {isSpeaking ? 'Speaking...' : 'Online'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isSpeaking && (
              <Button
                size="sm"
                variant="ghost"
                onClick={stopSpeaking}
                className="h-6 w-6 p-0 text-white hover:bg-white/20"
              >
                <VolumeX className="w-3 h-3" />
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-6 w-6 p-0 text-white hover:bg-white/20"
            >
              {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={onToggle}
              className="h-6 w-6 p-0 text-white hover:bg-white/20"
            >
              <X className="w-3 h-3" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 p-4 h-64 overflow-y-auto" ref={scrollRef}>
              <div className="space-y-3">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs p-3 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-[#34D399] to-[#3B82F6] text-white'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {message.isVoice && (
                          <div className="flex items-center gap-2 mb-1">
                            <Volume2 className="w-3 h-3" />
                            <span className="text-xs opacity-70">
                              {language === 'hi' ? 'आवाज़ संदेश' : 'Voice message'}
                            </span>
                          </div>
                        )}
                        
                        {message.hasImage && message.imageUrl && (
                          <div className="mb-2">
                            <ImageWithFallback
                              src={message.imageUrl}
                              alt="Receipt"
                              className="w-full h-32 object-cover rounded-lg"
                            />
                            <div className="flex items-center gap-2 mt-1">
                              <Receipt className="w-3 h-3" />
                              <span className="text-xs opacity-70">
                                {language === 'hi' ? 'रसीद स्कैन की गई' : 'Receipt scanned'}
                              </span>
                            </div>
                          </div>
                        )}
                        
                        {message.extractedData && (
                          <div className="mb-2 p-2 bg-white/20 rounded-lg text-xs">
                            <div className="flex items-center gap-1 mb-1">
                              <Eye className="w-3 h-3" />
                              <span>{language === 'hi' ? 'निकाला गया डेटा:' : 'Extracted data:'}</span>
                            </div>
                            <div>₹{message.extractedData.amount} • {message.extractedData.vendor}</div>
                            <div>{message.extractedData.category} • {message.extractedData.date}</div>
                          </div>
                        )}
                        
                        <p className="text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                        }`}>
                          {message.timestamp.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {/* Voice animation when listening */}
                {isListening && (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="flex justify-center"
                  >
                    <div className="bg-red-500 text-white px-4 py-2 rounded-full flex items-center gap-2">
                      <Mic className="w-4 h-4" />
                      <span className="text-sm">Listening...</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-gray-50">
              {isProcessingImage && (
                <div className="mb-3 p-2 bg-blue-50 rounded-lg flex items-center gap-2">
                  <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                  <span className="text-sm text-blue-700">
                    {language === 'hi' ? 'रसीद प्रोसेस हो रही है...' : 'Processing receipt...'}
                  </span>
                </div>
              )}
              
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={language === 'hi' ? 'संदेश लिखें या बोलें...' : 'Type or speak...'}
                    className="pr-10"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSendMessage(inputText);
                      }
                    }}
                    disabled={isListening || isProcessingImage}
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleSendMessage(inputText)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                    disabled={!inputText.trim() || isListening || isProcessingImage}
                  >
                    <Send className="w-3 h-3" />
                  </Button>
                </div>
                
                {/* Camera button */}
                <Button
                  size="sm"
                  onClick={handleCameraCapture}
                  disabled={isListening || isProcessingImage}
                  className="h-10 w-10 p-0 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0"
                  title={language === 'hi' ? 'रसीद स्कैन करें' : 'Scan receipt'}
                >
                  <Camera className="w-4 h-4" />
                </Button>
                
                {/* File upload button */}
                <Button
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isListening || isProcessingImage}
                  className="h-10 w-10 p-0 bg-gradient-to-r from-orange-500 to-red-500 text-white border-0"
                  title={language === 'hi' ? 'फोटो अपलोड करें' : 'Upload photo'}
                >
                  <Image className="w-4 h-4" />
                </Button>
                
                {/* Voice button */}
                <Button
                  size="sm"
                  onClick={handleVoiceInput}
                  disabled={isListening || isProcessingImage}
                  className={`h-10 w-10 p-0 ${
                    isListening
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                      : 'bg-gradient-to-r from-[#34D399] to-[#3B82F6]'
                  } text-white border-0`}
                  title={language === 'hi' ? 'आवाज़ से बोलें' : 'Voice input'}
                >
                  <Mic className="w-4 h-4" />
                </Button>
              </div>
              
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </>
        )}
      </Card>
    </motion.div>
  );
};