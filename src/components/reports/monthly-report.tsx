import React, { useState } from 'react';
import { ArrowLeft, Download, Calendar, TrendingUp, TrendingDown, PieChart, BarChart3, FileText, FileSpreadsheet } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
import { useLanguage } from '../language-provider';

interface MonthlyReportProps {
  onBack: () => void;
}

// Mock data for demonstration
const mockTransactionData = [
  { category: 'Food & Dining', amount: 8500, budget: 10000, transactions: 23, color: '#34D399' },
  { category: 'Transportation', amount: 3200, budget: 4000, transactions: 15, color: '#60A5FA' },
  { category: 'Shopping', amount: 12000, budget: 8000, transactions: 8, color: '#F87171' },
  { category: 'Entertainment', amount: 2800, budget: 3000, transactions: 6, color: '#FACC15' },
  { category: 'Healthcare', amount: 4500, budget: 5000, transactions: 3, color: '#A78BFA' },
  { category: 'Utilities', amount: 3500, budget: 4000, transactions: 4, color: '#FB7185' },
  { category: 'Education', amount: 6000, budget: 6000, transactions: 2, color: '#34D399' },
  { category: 'Others', amount: 1800, budget: 2000, transactions: 9, color: '#9CA3AF' }
];

const monthlyTrendData = [
  { month: 'Jul', income: 50000, expenses: 35000, savings: 15000 },
  { month: 'Aug', income: 52000, expenses: 38000, savings: 14000 },
  { month: 'Sep', income: 51000, expenses: 42300, savings: 8700 },
];

const dailySpendingData = [
  { day: '1', amount: 1200 },
  { day: '5', amount: 800 },
  { day: '10', amount: 2500 },
  { day: '15', amount: 1800 },
  { day: '20', amount: 3200 },
  { day: '25', amount: 1500 },
  { day: '30', amount: 2100 }
];

export function MonthlyReport({ onBack }: MonthlyReportProps) {
  const { language, t } = useLanguage();
  const [selectedMonth, setSelectedMonth] = useState('september-2024');
  const [selectedYear, setSelectedYear] = useState('2024');

  // Calculate totals
  const totalSpent = mockTransactionData.reduce((sum, item) => sum + item.amount, 0);
  const totalBudget = mockTransactionData.reduce((sum, item) => sum + item.budget, 0);
  const totalTransactions = mockTransactionData.reduce((sum, item) => sum + item.transactions, 0);
  const budgetUtilization = (totalSpent / totalBudget) * 100;
  const avgDailySpending = totalSpent / 30;

  // Generate PDF report
  const generatePDFReport = () => {
    const reportContent = `
MONTHLY EXPENDITURE REPORT
${selectedMonth.toUpperCase()} ${selectedYear}

===========================================

SUMMARY
- Total Spent: ₹${totalSpent.toLocaleString('en-IN')}
- Total Budget: ₹${totalBudget.toLocaleString('en-IN')}
- Budget Utilization: ${budgetUtilization.toFixed(1)}%
- Total Transactions: ${totalTransactions}
- Average Daily Spending: ₹${Math.round(avgDailySpending).toLocaleString('en-IN')}

CATEGORY BREAKDOWN
${mockTransactionData.map(item => 
  `${item.category}: ₹${item.amount.toLocaleString('en-IN')} / ₹${item.budget.toLocaleString('en-IN')} (${item.transactions} transactions)`
).join('\n')}

MONTHLY TRENDS
${monthlyTrendData.map(item => 
  `${item.month}: Income ₹${item.income.toLocaleString('en-IN')}, Expenses ₹${item.expenses.toLocaleString('en-IN')}, Savings ₹${item.savings.toLocaleString('en-IN')}`
).join('\n')}

Generated on: ${new Date().toLocaleDateString('en-IN')}
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `monthly-report-${selectedMonth}-${selectedYear}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Generate CSV report
  const generateCSVReport = () => {
    const csvContent = [
      ['Category', 'Amount Spent (₹)', 'Budget (₹)', 'Transactions', 'Utilization (%)'],
      ...mockTransactionData.map(item => [
        item.category,
        item.amount,
        item.budget,
        item.transactions,
        ((item.amount / item.budget) * 100).toFixed(1)
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `monthly-expenses-${selectedMonth}-${selectedYear}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white p-4">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1>Monthly Report</h1>
              <p className="text-emerald-100 text-sm">Detailed expenditure analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            <span>{selectedMonth.charAt(0).toUpperCase() + selectedMonth.slice(1).replace('-', ' ')}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Controls */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div>
                  <label className="block text-sm mb-1">Month</label>
                  <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="january-2024">January 2024</SelectItem>
                      <SelectItem value="february-2024">February 2024</SelectItem>
                      <SelectItem value="march-2024">March 2024</SelectItem>
                      <SelectItem value="april-2024">April 2024</SelectItem>
                      <SelectItem value="may-2024">May 2024</SelectItem>
                      <SelectItem value="june-2024">June 2024</SelectItem>
                      <SelectItem value="july-2024">July 2024</SelectItem>
                      <SelectItem value="august-2024">August 2024</SelectItem>
                      <SelectItem value="september-2024">September 2024</SelectItem>
                      <SelectItem value="october-2024">October 2024</SelectItem>
                      <SelectItem value="november-2024">November 2024</SelectItem>
                      <SelectItem value="december-2024">December 2024</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm mb-1">Year</label>
                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2023">2023</SelectItem>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Button onClick={generatePDFReport} className="bg-emerald-500 hover:bg-emerald-600">
                  <FileText className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
                <Button onClick={generateCSVReport} variant="outline">
                  <FileSpreadsheet className="h-4 w-4 mr-2" />
                  Download CSV
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm">Total Spent</p>
                  <p className="text-2xl font-semibold">₹{totalSpent.toLocaleString('en-IN')}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-emerald-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-cyan-500 to-cyan-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-100 text-sm">Budget</p>
                  <p className="text-2xl font-semibold">₹{totalBudget.toLocaleString('en-IN')}</p>
                </div>
                <PieChart className="h-8 w-8 text-cyan-200" />
              </div>
            </CardContent>
          </Card>

          <Card className={`bg-gradient-to-br ${budgetUtilization > 100 ? 'from-red-500 to-red-600' : budgetUtilization > 80 ? 'from-yellow-500 to-yellow-600' : 'from-green-500 to-green-600'} text-white`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm">Budget Used</p>
                  <p className="text-2xl font-semibold">{budgetUtilization.toFixed(1)}%</p>
                </div>
                {budgetUtilization > 100 ? (
                  <TrendingUp className="h-8 w-8 text-white/80" />
                ) : (
                  <TrendingDown className="h-8 w-8 text-white/80" />
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Transactions</p>
                  <p className="text-2xl font-semibold">{totalTransactions}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Breakdown Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5 text-emerald-500" />
                Category Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={mockTransactionData}
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      dataKey="amount"
                      label={({ category, amount }) => `${category}: ₹${amount.toLocaleString('en-IN')}`}
                    >
                      {mockTransactionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']} />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-cyan-500" />
                3-Month Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyTrendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `₹${(value/1000)}k`} />
                    <Tooltip formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, '']} />
                    <Legend />
                    <Line type="monotone" dataKey="income" stroke="#34D399" strokeWidth={3} name="Income" />
                    <Line type="monotone" dataKey="expenses" stroke="#F87171" strokeWidth={3} name="Expenses" />
                    <Line type="monotone" dataKey="savings" stroke="#60A5FA" strokeWidth={3} name="Savings" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Category Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Category Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockTransactionData.map((category, index) => {
                const utilization = (category.amount / category.budget) * 100;
                return (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: category.color }}
                        ></div>
                        <h4>{category.category}</h4>
                      </div>
                      <Badge 
                        variant={utilization > 100 ? "destructive" : utilization > 80 ? "secondary" : "default"}
                      >
                        {utilization.toFixed(1)}% Used
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Spent</p>
                        <p className="font-semibold">₹{category.amount.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Budget</p>
                        <p className="font-semibold">₹{category.budget.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Remaining</p>
                        <p className="font-semibold">₹{Math.max(0, category.budget - category.amount).toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Transactions</p>
                        <p className="font-semibold">{category.transactions}</p>
                      </div>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="mt-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            utilization > 100 ? 'bg-red-500' : 
                            utilization > 80 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${Math.min(utilization, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Daily Spending Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-purple-500" />
              Daily Spending Pattern
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailySpendingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis tickFormatter={(value) => `₹${value}`} />
                  <Tooltip formatter={(value) => [`₹${value.toLocaleString('en-IN')}`, 'Amount']} />
                  <Bar dataKey="amount" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Summary Insights */}
        <Card>
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">✓ Good Spending</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Food & Dining: 15% under budget</li>
                  <li>• Transportation: 20% under budget</li>
                  <li>• Entertainment: 7% under budget</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-red-600">⚠ Needs Attention</h4>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Shopping: 50% over budget</li>
                  <li>• Highest spending category</li>
                  <li>• Consider budget adjustment</li>
                </ul>
              </div>
            </div>
            
            <Separator className="my-4" />
            
            <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Monthly Summary</h4>
              <p className="text-sm text-muted-foreground">
                You spent ₹{totalSpent.toLocaleString('en-IN')} this month, which is {budgetUtilization.toFixed(1)}% of your budget. 
                Your average daily spending was ₹{Math.round(avgDailySpending).toLocaleString('en-IN')}. 
                {budgetUtilization > 100 ? 
                  ' Consider reviewing your shopping expenses as they exceeded the budget significantly.' :
                  ' You maintained good spending discipline across most categories.'
                }
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}