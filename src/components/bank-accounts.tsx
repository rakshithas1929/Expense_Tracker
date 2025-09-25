import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';
import { useLanguage } from './language-provider';
import { 
  ArrowLeft, 
  Plus, 
  CreditCard, 
  Building2, 
  Wallet, 
  Eye, 
  EyeOff,
  MoreVertical,
  Edit,
  Trash2,
  Link,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

interface BankAccount {
  id: string;
  name: string;
  bankName: string;
  accountNumber: string;
  balance: number;
  type: 'savings' | 'current' | 'credit';
  isLinked: boolean;
  lastSync: Date;
}

interface BankAccountsProps {
  onBack: () => void;
}

export const BankAccounts: React.FC<BankAccountsProps> = ({ onBack }) => {
  const { t } = useLanguage();
  const [showBalances, setShowBalances] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [accounts, setAccounts] = useState<BankAccount[]>([
    {
      id: '1',
      name: 'Primary Savings',
      bankName: 'State Bank of India',
      accountNumber: '****5678',
      balance: 124500,
      type: 'savings',
      isLinked: true,
      lastSync: new Date()
    },
    {
      id: '2',
      name: 'Salary Account',
      bankName: 'HDFC Bank',
      accountNumber: '****9012',
      balance: 45000,
      type: 'savings',
      isLinked: true,
      lastSync: new Date(Date.now() - 60000)
    },
    {
      id: '3',
      name: 'Credit Card',
      bankName: 'ICICI Bank',
      accountNumber: '****3456',
      balance: -15000,
      type: 'credit',
      isLinked: false,
      lastSync: new Date(Date.now() - 3600000)
    }
  ]);

  const [newAccount, setNewAccount] = useState({
    name: '',
    bankName: '',
    accountNumber: '',
    type: 'savings' as const
  });

  const bankList = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Canara Bank',
    'Union Bank of India',
    'Indian Bank',
    'Kotak Mahindra Bank',
    'YES Bank',
    'IndusInd Bank'
  ];

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'savings':
        return <Building2 className="w-5 h-5" />;
      case 'current':
        return <Wallet className="w-5 h-5" />;
      case 'credit':
        return <CreditCard className="w-5 h-5" />;
      default:
        return <Building2 className="w-5 h-5" />;
    }
  };

  const getAccountTypeColor = (type: string) => {
    switch (type) {
      case 'savings':
        return 'bg-green-100 text-green-800';
      case 'current':
        return 'bg-blue-100 text-blue-800';
      case 'credit':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAddAccount = () => {
    if (!newAccount.name || !newAccount.bankName || !newAccount.accountNumber) {
      alert('Please fill in all fields');
      return;
    }

    const account: BankAccount = {
      id: Date.now().toString(),
      ...newAccount,
      balance: 0,
      isLinked: false,
      lastSync: new Date()
    };

    setAccounts(prev => [...prev, account]);
    setNewAccount({ name: '', bankName: '', accountNumber: '', type: 'savings' });
    setIsAddDialogOpen(false);
  };

  const linkAccount = (accountId: string) => {
    setAccounts(prev => 
      prev.map(account => 
        account.id === accountId 
          ? { ...account, isLinked: true, lastSync: new Date() }
          : account
      )
    );
  };

  const deleteAccount = (accountId: string) => {
    if (confirm('Are you sure you want to remove this account?')) {
      setAccounts(prev => prev.filter(account => account.id !== accountId));
    }
  };

  const totalBalance = accounts
    .filter(account => account.type !== 'credit')
    .reduce((sum, account) => sum + account.balance, 0);

  const totalCredit = accounts
    .filter(account => account.type === 'credit')
    .reduce((sum, account) => sum + Math.abs(account.balance), 0);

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
        <h1 className="text-xl font-semibold">{t('bankAccounts')}</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-[#34D399] to-[#10B981] text-white border-0">
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Bank Account</DialogTitle>
              <DialogDescription>
                Add your bank account details to track your expenses and balances automatically.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="accountName">Account Name</Label>
                <Input
                  id="accountName"
                  value={newAccount.name}
                  onChange={(e) => setNewAccount(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Primary Savings"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bankName">Bank Name</Label>
                <Select 
                  value={newAccount.bankName} 
                  onValueChange={(value) => setNewAccount(prev => ({ ...prev, bankName: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a bank" />
                  </SelectTrigger>
                  <SelectContent>
                    {bankList.map((bank) => (
                      <SelectItem key={bank} value={bank}>
                        {bank}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="accountNumber">Account Number</Label>
                <Input
                  id="accountNumber"
                  value={newAccount.accountNumber}
                  onChange={(e) => setNewAccount(prev => ({ ...prev, accountNumber: e.target.value }))}
                  placeholder="Enter account number"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="accountType">Account Type</Label>
                <Select 
                  value={newAccount.type} 
                  onValueChange={(value: any) => setNewAccount(prev => ({ ...prev, type: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="savings">Savings Account</SelectItem>
                    <SelectItem value="current">Current Account</SelectItem>
                    <SelectItem value="credit">Credit Card</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setIsAddDialogOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleAddAccount}
                  className="flex-1 bg-gradient-to-r from-[#34D399] to-[#10B981] text-white border-0"
                >
                  Add Account
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="bg-gradient-to-r from-[#34D399] to-[#10B981] text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white/80">Total Balance</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowBalances(!showBalances)}
                className="h-6 w-6 p-0 text-white hover:bg-white/10"
              >
                {showBalances ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-200" />
              {showBalances ? (
                <h2 className="text-2xl font-semibold">₹{totalBalance.toLocaleString()}</h2>
              ) : (
                <h2 className="text-2xl font-semibold">₹••••••</h2>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-[#F59E0B] to-[#EF4444] text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white/80">Credit Used</h3>
            </div>
            <div className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-red-200" />
              {showBalances ? (
                <h2 className="text-2xl font-semibold">₹{totalCredit.toLocaleString()}</h2>
              ) : (
                <h2 className="text-2xl font-semibold">₹••••••</h2>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account List */}
      <div className="space-y-4">
        {accounts.map((account) => (
          <Card key={account.id} className="border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${getAccountTypeColor(account.type)}`}>
                    {getAccountIcon(account.type)}
                  </div>
                  <div>
                    <h3 className="font-semibold">{account.name}</h3>
                    <p className="text-sm text-muted-foreground">{account.bankName}</p>
                    <p className="text-xs text-muted-foreground">{account.accountNumber}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="flex items-center gap-2 mb-2">
                    {showBalances ? (
                      <span className={`font-semibold ${
                        account.balance >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        ₹{Math.abs(account.balance).toLocaleString()}
                      </span>
                    ) : (
                      <span className="font-semibold">₹••••••</span>
                    )}
                    <Badge className={getAccountTypeColor(account.type)}>
                      {account.type}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {account.isLinked ? (
                      <Badge variant="secondary" className="text-xs">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-1" />
                        Linked
                      </Badge>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => linkAccount(account.id)}
                        className="text-xs h-6 border-[#34D399] text-[#34D399] hover:bg-[#34D399] hover:text-white"
                      >
                        <Link className="w-3 h-3 mr-1" />
                        Link
                      </Button>
                    )}
                    
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteAccount(account.id)}
                      className="h-6 w-6 p-0 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
              
              {account.isLinked && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-xs text-muted-foreground">
                    Last synced: {account.lastSync.toLocaleString()}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {accounts.length === 0 && (
        <Card className="border-2 border-dashed border-gray-300">
          <CardContent className="p-12 text-center">
            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="font-medium text-gray-600 mb-2">No bank accounts added</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Add your bank accounts to track your expenses and balances automatically.
            </p>
            <Button 
              onClick={() => setIsAddDialogOpen(true)}
              className="bg-gradient-to-r from-[#34D399] to-[#10B981] text-white border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Account
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};