import React, { useState } from 'react';
import { ArrowLeft, Plus, Users, Home, Crown, Settings, Camera, Trash2, Edit3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useLanguage } from './language-provider';
import { toast } from 'sonner';

interface GroupMember {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  role: 'admin' | 'member';
  balance: number;
}

interface Group {
  id: string;
  name: string;
  type: 'family' | 'friends' | 'roommates' | 'travel' | 'custom';
  members: GroupMember[];
  totalExpenses: number;
  createdAt: string;
  description?: string;
}

interface GroupExpense {
  id: string;
  groupId: string;
  description: string;
  amount: number;
  paidBy: string;
  splitAmong: string[];
  category: string; 
  date: string;
  receipt?: string;
}

interface GroupTrackingProps {
  onBack: () => void;
}

export function GroupTracking({ onBack }: GroupTrackingProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('groups');
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<string | null>(null);

  // Mock data
  const [groups, setGroups] = useState<Group[]>([
    {
      id: '1',
      name: 'Family Budget',
      type: 'family',
      members: [
        { id: '1', name: 'You', email: 'you@example.com', role: 'admin', balance: -500 },
        { id: '2', name: 'Spouse', email: 'spouse@example.com', role: 'member', balance: 300 },
        { id: '3', name: 'Child 1', email: '', role: 'member', balance: 200 }
      ],
      totalExpenses: 25000,
      createdAt: '2024-01-15',
      description: 'Family household expenses'
    },
    {
      id: '2', 
      name: 'Roommates',
      type: 'roommates',
      members: [
        { id: '1', name: 'You', email: 'you@example.com', role: 'admin', balance: 0 },
        { id: '4', name: 'Rahul', email: 'rahul@example.com', role: 'member', balance: -800 },
        { id: '5', name: 'Priya', email: 'priya@example.com', role: 'member', balance: 800 }
      ],
      totalExpenses: 15000,
      createdAt: '2024-02-01',
      description: 'Shared apartment expenses'
    }
  ]);

  const [groupExpenses, setGroupExpenses] = useState<GroupExpense[]>([
    {
      id: '1',
      groupId: '1',
      description: 'Grocery Shopping',
      amount: 2500,
      paidBy: '1',
      splitAmong: ['1', '2', '3'],
      category: 'Food',
      date: '2024-03-15',
    },
    {
      id: '2', 
      groupId: '1',
      description: 'Electricity Bill',
      amount: 1800,
      paidBy: '2',
      splitAmong: ['1', '2'],
      category: 'Utilities',
      date: '2024-03-10',
    }
  ]);

  const handleCreateGroup = (formData: any) => {
    const newGroup: Group = {
      id: Date.now().toString(),
      name: formData.name,
      type: formData.type,
      members: [
        { id: '1', name: 'You', email: 'you@example.com', role: 'admin', balance: 0 }
      ],
      totalExpenses: 0,
      createdAt: new Date().toISOString().split('T')[0],
      description: formData.description
    };
    setGroups([...groups, newGroup]);
    setIsCreateGroupOpen(false);
    toast.success(t('Group created successfully'));
  };

  const handleAddExpense = (formData: any) => {
    const newExpense: GroupExpense = {
      id: Date.now().toString(),
      groupId: selectedGroup!,
      description: formData.description,
      amount: parseFloat(formData.amount),
      paidBy: formData.paidBy,
      splitAmong: formData.splitAmong,
      category: formData.category,
      date: new Date().toISOString().split('T')[0],
      receipt: formData.receipt
    };
    setGroupExpenses([...groupExpenses, newExpense]);
    setIsAddExpenseOpen(false);
    toast.success(t('Expense added to group'));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'family': return <Home className="w-4 h-4" />;
      case 'roommates': return <Users className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  const getBalanceColor = (balance: number) => {
    if (balance > 0) return 'text-green-600';
    if (balance < 0) return 'text-red-600'; 
    return 'text-gray-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-green-100 sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl text-gray-900">{t('Group & Household')}</h1>
              <p className="text-sm text-gray-600">{t('Manage shared expenses')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="groups">{t('Groups')}</TabsTrigger>
            <TabsTrigger value="expenses">{t('Expenses')}</TabsTrigger>
            <TabsTrigger value="balances">{t('Balances')}</TabsTrigger>
          </TabsList>

          {/* Groups Tab */}
          <TabsContent value="groups" className="space-y-4 mt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-gray-900">{t('Your Groups')}</h2>
              <Dialog open={isCreateGroupOpen} onOpenChange={setIsCreateGroupOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-green-500 to-blue-500">
                    <Plus className="w-4 h-4 mr-1" />
                    {t('Create')}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t('Create New Group')}</DialogTitle>
                  </DialogHeader>
                  <CreateGroupForm onSubmit={handleCreateGroup} onCancel={() => setIsCreateGroupOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {groups.map((group) => (
                <Card key={group.id} className="border-green-100 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-r from-green-100 to-blue-100 rounded-lg">
                          {getTypeIcon(group.type)}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{group.name}</h3>
                          <p className="text-sm text-gray-600">{group.members.length} {t('members')}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="capitalize">
                        {t(group.type)}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">{t('Total Expenses')}</p>
                        <p className="font-medium text-gray-900">₹{group.totalExpenses.toLocaleString()}</p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setSelectedGroup(group.id);
                          setActiveTab('expenses');
                        }}
                      >
                        {t('View Details')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Expenses Tab */}
          <TabsContent value="expenses" className="space-y-4 mt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-gray-900">{t('Group Expenses')}</h2>
              <Dialog open={isAddExpenseOpen} onOpenChange={setIsAddExpenseOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-green-500 to-blue-500">
                    <Plus className="w-4 h-4 mr-1" />
                    {t('Add Expense')}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t('Add Group Expense')}</DialogTitle>
                  </DialogHeader>
                  <AddExpenseForm 
                    groups={groups}
                    onSubmit={handleAddExpense} 
                    onCancel={() => setIsAddExpenseOpen(false)}
                    selectedGroup={selectedGroup}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {groupExpenses.map((expense) => {
                const group = groups.find(g => g.id === expense.groupId);
                const paidByMember = group?.members.find(m => m.id === expense.paidBy);
                
                return (
                  <Card key={expense.id} className="border-green-100">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-medium text-gray-900">{expense.description}</h3>
                          <p className="text-sm text-gray-600">{group?.name}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">₹{expense.amount}</p>
                          <p className="text-sm text-gray-600">{expense.date}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-600">{t('Paid by')}:</span>
                          <Badge variant="secondary">{paidByMember?.name}</Badge>
                        </div>
                        <Badge variant="outline">{expense.category}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Balances Tab */}
          <TabsContent value="balances" className="space-y-4 mt-6">
            <h2 className="text-lg text-gray-900">{t('Settlement Balance')}</h2>
            
            {groups.map((group) => (
              <Card key={group.id} className="border-green-100">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    {getTypeIcon(group.type)}
                    {group.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {group.members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900 flex items-center gap-1">
                            {member.name}
                            {member.role === 'admin' && <Crown className="w-3 h-3 text-yellow-500" />}
                          </p>
                          <p className="text-sm text-gray-600">{member.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${getBalanceColor(member.balance)}`}>
                          {member.balance > 0 ? '+' : ''}₹{Math.abs(member.balance)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {member.balance > 0 ? t('Gets back') : member.balance < 0 ? t('Owes') : t('Settled')}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Create Group Form Component
function CreateGroupForm({ onSubmit, onCancel }: { onSubmit: (data: any) => void; onCancel: () => void }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    type: 'family',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Group Name')}
        </label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder={t('Enter group name')}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Group Type')}
        </label>
        <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="family">{t('Family')}</SelectItem>
            <SelectItem value="friends">{t('Friends')}</SelectItem>
            <SelectItem value="roommates">{t('Roommates')}</SelectItem>
            <SelectItem value="travel">{t('Travel')}</SelectItem>
            <SelectItem value="custom">{t('Custom')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Description')} ({t('Optional')})
        </label>
        <Input
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder={t('Brief description')}
        />
      </div>

      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          {t('Cancel')}
        </Button>
        <Button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-blue-500">
          {t('Create Group')}
        </Button>
      </div>
    </form>
  );
}

// Add Expense Form Component
function AddExpenseForm({ 
  groups, 
  onSubmit, 
  onCancel, 
  selectedGroup 
}: { 
  groups: Group[]; 
  onSubmit: (data: any) => void; 
  onCancel: () => void;
  selectedGroup: string | null;
}) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    groupId: selectedGroup || '',
    description: '',
    amount: '',
    paidBy: '1',
    splitAmong: ['1'],
    category: 'Food'
  });

  const currentGroup = groups.find(g => g.id === formData.groupId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Group')}
        </label>
        <Select value={formData.groupId} onValueChange={(value) => setFormData({ ...formData, groupId: value })}>
          <SelectTrigger>
            <SelectValue placeholder={t('Select group')} />
          </SelectTrigger>
          <SelectContent>
            {groups.map((group) => (
              <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Description')}
        </label>
        <Input
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder={t('What was this expense for?')}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Amount')} (₹)
        </label>
        <Input
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          placeholder="0.00"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Paid by')}
        </label>
        <Select value={formData.paidBy} onValueChange={(value) => setFormData({ ...formData, paidBy: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {currentGroup?.members.map((member) => (
              <SelectItem key={member.id} value={member.id}>{member.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Category')}
        </label>
        <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Food">{t('Food')}</SelectItem>
            <SelectItem value="Transport">{t('Transport')}</SelectItem>
            <SelectItem value="Utilities">{t('Utilities')}</SelectItem>
            <SelectItem value="Entertainment">{t('Entertainment')}</SelectItem>
            <SelectItem value="Shopping">{t('Shopping')}</SelectItem>
            <SelectItem value="Healthcare">{t('Healthcare')}</SelectItem>
            <SelectItem value="Other">{t('Other')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          {t('Cancel')}
        </Button>
        <Button type="submit" className="flex-1 bg-gradient-to-r from-green-500 to-blue-500">
          {t('Add Expense')}
        </Button>
      </div>
    </form>
  );
}