import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { useLanguage } from '../language-provider';
import { 
  ArrowLeft, 
  Mic, 
  Camera, 
  Plus,
  Utensils,
  Car,
  Receipt,
  ShoppingBag,
  Gamepad2,
  Heart,
  GraduationCap,
  MoreHorizontal
} from 'lucide-react';

interface AddTransactionProps {
  onBack: () => void;
  onSave: (transaction: any) => void;
}

export const AddTransaction: React.FC<AddTransactionProps> = ({ onBack, onSave }) => {
  const { t } = useLanguage();
  const [isListening, setIsListening] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense'
  });

  const categories = [
    { id: 'food', name: t('food'), icon: Utensils, color: '#34D399' },
    { id: 'transport', name: t('transport'), icon: Car, color: '#3B82F6' },
    { id: 'bills', name: t('bills'), icon: Receipt, color: '#F59E0B' },
    { id: 'shopping', name: t('shopping'), icon: ShoppingBag, color: '#EF4444' },
    { id: 'entertainment', name: t('entertainment'), icon: Gamepad2, color: '#8B5CF6' },
    { id: 'healthcare', name: t('healthcare'), icon: Heart, color: '#F97316' },
    { id: 'education', name: t('education'), icon: GraduationCap, color: '#06B6D4' },
    { id: 'others', name: t('others'), icon: MoreHorizontal, color: '#6B7280' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }
    
    const transaction = {
      ...formData,
      amount: parseFloat(formData.amount),
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    
    onSave(transaction);
    onBack();
  };

  const handleVoiceInput = () => {
    setIsListening(true);
    // Simulate voice recognition
    setTimeout(() => {
      setIsListening(false);
      setFormData(prev => ({
        ...prev,
        amount: '500',
        category: 'food',
        description: 'Grocery shopping'
      }));
    }, 2000);
  };

  const handleImageCapture = () => {
    // Simulate image capture and AI recognition
    alert('Image capture feature would use AI to extract expense details from receipts');
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          onClick={onBack}
          className="p-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-xl font-semibold">{t('addTransaction')}</h1>
        <div className="w-10" />
      </div>

      {/* Quick Input Methods */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Button
          onClick={handleVoiceInput}
          disabled={isListening}
          className={`h-16 flex-col gap-2 ${
            isListening 
              ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
              : 'bg-gradient-to-r from-[#34D399] to-[#10B981]'
          } text-white border-0`}
        >
          <Mic className="w-6 h-6" />
          <span>{isListening ? 'Listening...' : t('voiceInput')}</span>
        </Button>
        
        <Button
          onClick={handleImageCapture}
          variant="outline"
          className="h-16 border-[#34D399] text-[#34D399] hover:bg-[#34D399] hover:text-white flex-col gap-2"
        >
          <Camera className="w-6 h-6" />
          <span>{t('imageCapture')}</span>
        </Button>
      </div>

      {/* Main Form */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Amount */}
            <div className="space-y-2">
              <Label htmlFor="amount">{t('amount')} (₹) *</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">₹</span>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => handleInputChange('amount', e.target.value)}
                  className="h-14 pl-8 text-lg"
                  placeholder="0.00"
                  step="0.01"
                  required
                />
              </div>
            </div>

            {/* Category Selection */}
            <div className="space-y-3">
              <Label>{t('category')} *</Label>
              <div className="grid grid-cols-4 gap-3">
                {categories.map((category) => {
                  const IconComponent = category.icon;
                  const isSelected = formData.category === category.id;
                  
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleInputChange('category', category.id)}
                      className={`p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                        isSelected
                          ? 'border-[#34D399] bg-[#34D399]/10'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      style={{
                        borderColor: isSelected ? category.color : undefined,
                        backgroundColor: isSelected ? `${category.color}20` : undefined
                      }}
                    >
                      <IconComponent 
                        className="w-6 h-6" 
                        style={{ color: isSelected ? category.color : '#6B7280' }}
                      />
                      <span className={`text-xs text-center ${
                        isSelected ? 'font-medium' : ''
                      }`}>
                        {category.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">{t('description')}</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="h-20"
                placeholder="Add a note about this transaction..."
              />
            </div>

            {/* Date */}
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                className="h-12"
              />
            </div>

            {/* Transaction Type */}
            <div className="space-y-2">
              <Label>Type</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant={formData.type === 'expense' ? 'default' : 'outline'}
                  onClick={() => handleInputChange('type', 'expense')}
                  className={`h-12 ${
                    formData.type === 'expense' 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  Expense
                </Button>
                <Button
                  type="button"
                  variant={formData.type === 'income' ? 'default' : 'outline'}
                  onClick={() => handleInputChange('type', 'income')}
                  className={`h-12 ${
                    formData.type === 'income' 
                      ? 'bg-green-500 hover:bg-green-600 text-white' 
                      : 'border-green-500 text-green-500 hover:bg-green-500 hover:text-white'
                  }`}
                >
                  Income
                </Button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex-1 h-12"
              >
                {t('cancel')}
              </Button>
              <Button
                type="submit"
                className="flex-1 h-12 bg-gradient-to-r from-[#34D399] to-[#10B981] hover:from-[#10B981] hover:to-[#059669] text-white border-0"
              >
                <Plus className="w-4 h-4 mr-2" />
                {t('save')}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};