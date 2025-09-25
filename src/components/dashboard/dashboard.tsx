import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { useLanguage } from '../language-provider';
import { 
  Plus, 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Eye,
  EyeOff,
  Settings,
  CreditCard,
  PieChart,
  Users,
  Shield,
  Accessibility,
  FileBarChart
} from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface DashboardProps {
  onAddTransaction: () => void;
  onBankAccounts: () => void;
  onSettings: () => void;
  onGroupTracking?: () => void;
  onEmergencyAlerts?: () => void;
  onOneButtonMode?: () => void;
  onReports?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  onAddTransaction, 
  onBankAccounts, 
  onSettings,
  onGroupTracking,
  onEmergencyAlerts,
  onOneButtonMode,
  onReports
}) => {
  const { t } = useLanguage();
  const [showBalance, setShowBalance] = useState(true);

  // Mock data
  const totalExpenses = 45600;
  const monthlyBudget = 60000;
  const budgetUsed = (totalExpenses / monthlyBudget) * 100;
  
  const getBudgetStatus = () => {
    if (budgetUsed < 70) return { status: 'safe', color: '#34D399', label: t('safe') };
    if (budgetUsed < 90) return { status: 'warning', color: '#FACC15', label: t('warning') };
    return { status: 'danger', color: '#F87171', label: t('danger') };
  };

  const budgetStatus = getBudgetStatus();

  const categoryData = [
    { name: t('food'), value: 15000, color: '#34D399' },
    { name: t('transport'), value: 8500, color: '#3B82F6' },
    { name: t('bills'), value: 12000, color: '#F59E0B' },
    { name: t('shopping'), value: 6000, color: '#EF4444' },
    { name: t('entertainment'), value: 4100, color: '#8B5CF6' }
  ];

  const weeklyData = [
    { day: 'Mon', amount: 2400 },
    { day: 'Tue', amount: 1800 },
    { day: 'Wed', amount: 3200 },
    { day: 'Thu', amount: 1500 },
    { day: 'Fri', amount: 4200 },
    { day: 'Sat', amount: 3800 },
    { day: 'Sun', amount: 2100 }
  ];

  const recentTransactions = [
    { id: 1, description: 'Grocery Shopping', amount: 2500, category: t('food'), date: 'Today', type: 'expense' },
    { id: 2, description: 'Metro Card Recharge', amount: 500, category: t('transport'), date: 'Yesterday', type: 'expense' },
    { id: 3, description: 'Electricity Bill', amount: 3200, category: t('bills'), date: '2 days ago', type: 'expense' },
    { id: 4, description: 'Salary Credit', amount: 75000, category: 'Income', date: '3 days ago', type: 'income' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Good Morning! 👋</h1>
          <p className="text-muted-foreground">Here's your financial overview</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onSettings}
          className="h-10 w-10 p-0"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>

      {/* Balance Overview */}
      <Card className="bg-gradient-to-r from-[#34D399] to-[#3B82F6] text-white border-0">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-sm">Total Balance</p>
              <div className="flex items-center gap-3">
                {showBalance ? (
                  <h2 className="text-3xl font-semibold">₹ 1,24,500</h2>
                ) : (
                  <h2 className="text-3xl font-semibold">₹ ••••••</h2>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowBalance(!showBalance)}
                  className="h-8 w-8 p-0 text-white hover:bg-white/10"
                >
                  {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>
            <Wallet className="w-12 h-12 text-white/60" />
          </div>
          
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-200" />
              <span className="text-sm">+₹15,000 this month</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-red-200" />
              <span className="text-sm">-₹{totalExpenses.toLocaleString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={onAddTransaction}
          className="h-16 bg-gradient-to-r from-[#34D399] to-[#10B981] hover:from-[#10B981] hover:to-[#059669] text-white border-0 flex-col gap-2"
        >
          <Plus className="w-6 h-6" />
          <span>{t('addTransaction')}</span>
        </Button>
        <Button
          onClick={onBankAccounts}
          variant="outline"
          className="h-16 border-[#34D399] text-[#34D399] hover:bg-[#34D399] hover:text-white flex-col gap-2"
        >
          <CreditCard className="w-6 h-6" />
          <span>{t('bankAccounts')}</span>
        </Button>
      </div>

      {/* Advanced Features */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{t('Advanced Features')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Button 
              onClick={onReports}
              variant="outline" 
              className="h-20 flex flex-col gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50"
            >
              <FileBarChart className="w-6 h-6" />
              <span className="text-sm">{t('Monthly Reports')}</span>
            </Button>
            
            <Button 
              onClick={onGroupTracking}
              variant="outline" 
              className="h-20 flex flex-col gap-2 border-blue-200 text-blue-700 hover:bg-blue-50"
            >
              <Users className="w-6 h-6" />
              <span className="text-sm">{t('Group & Household')}</span>
            </Button>
            
            <Button 
              onClick={onEmergencyAlerts}
              variant="outline" 
              className="h-20 flex flex-col gap-2 border-red-200 text-red-700 hover:bg-red-50"
            >
              <Shield className="w-6 h-6" />
              <span className="text-sm">{t('Emergency & Safety')}</span>
            </Button>
            
            <Button 
              onClick={onOneButtonMode}
              variant="outline" 
              className="h-20 flex flex-col gap-2 border-purple-200 text-purple-700 hover:bg-purple-50"
            >
              <Accessibility className="w-6 h-6" />
              <span className="text-sm">{t('One Button Mode')}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Budget Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>{t('budget')} Status</span>
            <Badge 
              style={{ backgroundColor: budgetStatus.color }}
              className="text-white"
            >
              {budgetStatus.label}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>₹{totalExpenses.toLocaleString()} spent</span>
            <span>₹{monthlyBudget.toLocaleString()} budget</span>
          </div>
          <Progress 
            value={budgetUsed} 
            className="h-3"
            style={{ 
              backgroundColor: '#e5e7eb',
            }}
          />
          <p className="text-sm text-muted-foreground">
            {budgetUsed < 90 
              ? `You have ₹${(monthlyBudget - totalExpenses).toLocaleString()} remaining this month`
              : 'You have exceeded your monthly budget!'
            }
          </p>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Category Spending */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="w-5 h-5" />
              Category Spending
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Spending */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Spending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip formatter={(value) => `₹${value}`} />
                  <Bar dataKey="amount" fill="#34D399" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>{t('recentTransactions')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div className="flex-1">
                  <p className="font-medium">{transaction.description}</p>
                  <p className="text-sm text-muted-foreground">{transaction.category} • {transaction.date}</p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${
                    transaction.type === 'expense' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {transaction.type === 'expense' ? '-' : '+'}₹{transaction.amount.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};