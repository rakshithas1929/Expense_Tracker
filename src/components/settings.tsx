import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { useLanguage, Language } from './language-provider';
import { 
  ArrowLeft, 
  User, 
  Bell, 
  Globe, 
  Shield, 
  Trash2, 
  LogOut,
  Phone,
  Mail,
  Key,
  Volume2,
  Smartphone
} from 'lucide-react';

interface SettingsProps {
  onBack: () => void;
  onLogout: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onBack, onLogout }) => {
  const { t, language, setLanguage } = useLanguage();
  const [profile, setProfile] = useState({
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 9876543210'
  });
  
  const [notifications, setNotifications] = useState({
    budgetAlerts: true,
    expenseReminders: true,
    monthlyReports: true,
    voiceAlerts: false,
    smsNotifications: true
  });

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
    { code: 'mr', name: 'मराठी (Marathi)' },
    { code: 'bn', name: 'বাংলা (Bengali)' },
    { code: 'ml', name: 'മലയാളം (Malayalam)' },
    { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' },
    { code: 'or', name: 'ଓଡ଼ିଆ (Odia)' },
    { code: 'as', name: 'অসমীয়া (Assamese)' }
  ];

  const handleProfileUpdate = () => {
    alert('Profile updated successfully!');
  };

  const handlePasswordChange = () => {
    alert('Password change functionality would be implemented here');
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      alert('Account deletion functionality would be implemented here');
    }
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
        <h1 className="text-xl font-semibold">{t('settings')}</h1>
        <div className="w-10" />
      </div>

      <div className="space-y-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              {t('profile')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">{t('name')}</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                className="h-12"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile(prev => ({ ...prev, email: e.target.value }))}
                className="h-12"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">{t('phone')}</Label>
              <Input
                id="phone"
                type="tel"
                value={profile.phone}
                onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                className="h-12"
              />
            </div>
            
            <Button 
              onClick={handleProfileUpdate}
              className="w-full bg-gradient-to-r from-[#34D399] to-[#10B981] text-white border-0"
            >
              Update Profile
            </Button>
          </CardContent>
        </Card>

        {/* Language Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              {t('language')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label>Preferred Language</Label>
              <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                The app interface and voice assistant will use this language.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              {t('notifications')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Budget Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified when you approach your budget limit
                </p>
              </div>
              <Switch
                checked={notifications.budgetAlerts}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, budgetAlerts: checked }))
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4" />
                  Voice Alerts
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive voice notifications in your selected language
                </p>
              </div>
              <Switch
                checked={notifications.voiceAlerts}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, voiceAlerts: checked }))
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  SMS Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Get SMS alerts for important budget updates
                </p>
              </div>
              <Switch
                checked={notifications.smsNotifications}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, smsNotifications: checked }))
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Monthly Reports</Label>
                <p className="text-sm text-muted-foreground">
                  Receive monthly expense summary reports
                </p>
              </div>
              <Switch
                checked={notifications.monthlyReports}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, monthlyReports: checked }))
                }
              />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Expense Reminders</Label>
                <p className="text-sm text-muted-foreground">
                  Daily reminders to log your expenses
                </p>
              </div>
              <Switch
                checked={notifications.expenseReminders}
                onCheckedChange={(checked) => 
                  setNotifications(prev => ({ ...prev, expenseReminders: checked }))
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button 
              onClick={handlePasswordChange}
              variant="outline"
              className="w-full h-12 justify-start"
            >
              <Key className="w-4 h-4 mr-3" />
              Change Password
            </Button>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-medium text-yellow-800 mb-2">Data Privacy Notice</h4>
              <p className="text-sm text-yellow-700">
                This app is designed for personal expense tracking. Please do not store sensitive 
                personal information or financial data that could be used for identity theft.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card>
          <CardContent className="pt-6 space-y-4">
            <Button 
              onClick={onLogout}
              variant="outline"
              className="w-full h-12 justify-start border-red-200 text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-3" />
              {t('logout') || 'Logout'}
            </Button>
            
            <Button 
              onClick={handleDeleteAccount}
              variant="outline"
              className="w-full h-12 justify-start border-red-500 text-red-600 hover:bg-red-500 hover:text-white"
            >
              <Trash2 className="w-4 h-4 mr-3" />
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};