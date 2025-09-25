import React, { useState, useEffect } from 'react';
import { ArrowLeft, Shield, AlertTriangle, Phone, MessageCircle, Bell, Settings, Plus, Trash2, Edit3, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { useLanguage } from './language-provider';
import { toast } from 'sonner';

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  priority: 'primary' | 'secondary';
  canReceiveAlerts: boolean;
}

interface SafetyAlert {
  id: string;
  type: 'unusual_spending' | 'large_transaction' | 'location_change' | 'budget_breach' | 'fraud_detection';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  isActive: boolean;
  threshold?: number;
  createdAt: string;
  actionTaken?: boolean;
}

interface SafetySettings {
  emergencyMode: boolean;
  locationTracking: boolean;
  fraudDetection: boolean;
  unusualSpendingAlert: boolean;
  spendingThreshold: number;
  autoLockAccount: boolean;
  emergencyCallButton: boolean;
}

interface EmergencyAlertsProps {
  onBack: () => void;
}

export function EmergencyAlerts({ onBack }: EmergencyAlertsProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('alerts');
  const [isAddContactOpen, setIsAddContactOpen] = useState(false);
  const [emergencyMode, setEmergencyMode] = useState(false);

  // Mock data
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>([
    {
      id: '1',
      name: 'Rajesh Kumar (Spouse)',
      phone: '+91 98765 43210',
      relationship: 'spouse',
      priority: 'primary',
      canReceiveAlerts: true
    },
    {
      id: '2', 
      name: 'Dr. Priya Sharma',
      phone: '+91 87654 32109',
      relationship: 'doctor',
      priority: 'secondary',
      canReceiveAlerts: true
    },
    {
      id: '3',
      name: 'Mumbai Police',
      phone: '100',
      relationship: 'emergency_service',
      priority: 'primary',
      canReceiveAlerts: false
    }
  ]);

  const [safetyAlerts, setSafetyAlerts] = useState<SafetyAlert[]>([
    {
      id: '1',
      type: 'unusual_spending',
      title: 'Unusual Spending Pattern Detected',
      description: 'You spent ₹8,500 at 2:30 AM, which is unusual for your normal spending pattern.',
      severity: 'high',
      isActive: true,
      createdAt: '2024-03-15 02:30:00',
      actionTaken: false
    },
    {
      id: '2',
      type: 'large_transaction', 
      title: 'Large Transaction Alert',
      description: 'Transaction of ₹25,000 made at Unknown Merchant. Location: Mumbai Central.',
      severity: 'medium',
      isActive: true,
      threshold: 20000,
      createdAt: '2024-03-14 14:22:00',
      actionTaken: true
    }
  ]);

  const [safetySettings, setSafetySettings] = useState<SafetySettings>({
    emergencyMode: false,
    locationTracking: true,
    fraudDetection: true,
    unusualSpendingAlert: true,
    spendingThreshold: 20000,
    autoLockAccount: false,
    emergencyCallButton: true
  });

  const handleEmergencyCall = () => {
    const primaryContact = emergencyContacts.find(c => c.priority === 'primary' && c.phone !== '100');
    if (primaryContact) {
      toast.success(`Calling ${primaryContact.name}...`);
      // In a real app, this would initiate a phone call
    } else {
      toast.error('No primary emergency contact set');
    }
  };

  const handleSOSAlert = () => {
    setEmergencyMode(true);
    toast.success('SOS alert sent to all emergency contacts');
    
    // Send location and alert to all emergency contacts
    emergencyContacts
      .filter(c => c.canReceiveAlerts)
      .forEach(contact => {
        console.log(`Sending SOS to ${contact.name}: Emergency alert triggered`);
      });
  };

  const handleAddContact = (formData: any) => {
    const newContact: EmergencyContact = {
      id: Date.now().toString(),
      name: formData.name,
      phone: formData.phone,
      relationship: formData.relationship,
      priority: formData.priority,
      canReceiveAlerts: true
    };
    setEmergencyContacts([...emergencyContacts, newContact]);
    setIsAddContactOpen(false);
    toast.success(t('Emergency contact added'));
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'unusual_spending': return <AlertTriangle className="w-4 h-4" />;
      case 'large_transaction': return <Shield className="w-4 h-4" />;
      case 'location_change': return <MapPin className="w-4 h-4" />;
      case 'fraud_detection': return <Shield className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      case 'low': return 'border-green-200 bg-green-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'high': return <Badge variant="destructive">{t('High')}</Badge>;
      case 'medium': return <Badge className="bg-yellow-500 text-white">{t('Medium')}</Badge>;
      case 'low': return <Badge className="bg-green-500 text-white">{t('Low')}</Badge>;
      default: return <Badge variant="outline">{t('Unknown')}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-red-100 sticky top-0 z-40">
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
            <div className="flex-1">
              <h1 className="text-xl text-gray-900">{t('Emergency & Safety')}</h1>
              <p className="text-sm text-gray-600">{t('Protect your finances')}</p>
            </div>
            
            {/* Emergency Mode Indicator */}
            {emergencyMode && (
              <Badge variant="destructive" className="animate-pulse">
                {t('Emergency Mode')}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Emergency Action Buttons */}
      {safetySettings.emergencyCallButton && (
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex gap-2">
            <Button 
              onClick={handleEmergencyCall}
              className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
            >
              <Phone className="w-4 h-4 mr-2" />
              {t('Emergency Call')}
            </Button>
            <Button 
              onClick={handleSOSAlert}
              variant="destructive"
              className="flex-1"
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              {t('SOS Alert')}
            </Button>
          </div>
        </div>
      )}

      <div className="max-w-md mx-auto px-4 pb-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="alerts">{t('Alerts')}</TabsTrigger>
            <TabsTrigger value="contacts">{t('Contacts')}</TabsTrigger>
            <TabsTrigger value="settings">{t('Settings')}</TabsTrigger>
          </TabsList>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-4 mt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-gray-900">{t('Safety Alerts')}</h2>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setSafetyAlerts(safetyAlerts.map(a => ({ ...a, actionTaken: true })))}
              >
                {t('Mark All Read')}
              </Button>
            </div>

            {emergencyMode && (
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  {t('Emergency mode is active. All financial activities are being monitored closely.')}
                </AlertDescription>
              </Alert>
            )}

            <div className="space-y-3">
              {safetyAlerts.filter(alert => alert.isActive).map((alert) => (
                <Card key={alert.id} className={`border ${getSeverityColor(alert.severity)}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getAlertIcon(alert.type)}
                        <div>
                          <h3 className="font-medium text-gray-900">{alert.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                        </div>
                      </div>
                      {getSeverityBadge(alert.severity)}
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-xs text-gray-500">{alert.createdAt}</p>
                      <div className="flex gap-2">
                        {!alert.actionTaken && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => {
                              setSafetyAlerts(safetyAlerts.map(a => 
                                a.id === alert.id ? { ...a, actionTaken: true } : a
                              ));
                              toast.success(t('Alert acknowledged'));
                            }}
                          >
                            {t('Acknowledge')}
                          </Button>
                        )}
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => {
                            setSafetyAlerts(safetyAlerts.map(a => 
                              a.id === alert.id ? { ...a, isActive: false } : a
                            ));
                            toast.success(t('Alert dismissed'));
                          }}
                        >
                          {t('Dismiss')}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Contacts Tab */}
          <TabsContent value="contacts" className="space-y-4 mt-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg text-gray-900">{t('Emergency Contacts')}</h2>
              <Dialog open={isAddContactOpen} onOpenChange={setIsAddContactOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-blue-500 to-purple-500">
                    <Plus className="w-4 h-4 mr-1" />
                    {t('Add Contact')}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t('Add Emergency Contact')}</DialogTitle>
                  </DialogHeader>
                  <AddContactForm onSubmit={handleAddContact} onCancel={() => setIsAddContactOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {emergencyContacts.map((contact) => (
                <Card key={contact.id} className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900">{contact.name}</h3>
                        <p className="text-sm text-gray-600">{contact.phone}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={contact.priority === 'primary' ? 'default' : 'secondary'}>
                          {t(contact.priority)}
                        </Badge>
                        <Switch 
                          checked={contact.canReceiveAlerts}
                          onCheckedChange={(checked) => {
                            setEmergencyContacts(emergencyContacts.map(c => 
                              c.id === contact.id ? { ...c, canReceiveAlerts: checked } : c
                            ));
                          }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 capitalize">{t(contact.relationship)}</p>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Phone className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-4 mt-6">
            <h2 className="text-lg text-gray-900">{t('Safety Settings')}</h2>
            
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-base">{t('Alert Preferences')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{t('Fraud Detection')}</p>
                    <p className="text-sm text-gray-600">{t('Monitor for suspicious activities')}</p>
                  </div>
                  <Switch 
                    checked={safetySettings.fraudDetection}
                    onCheckedChange={(checked) => 
                      setSafetySettings({ ...safetySettings, fraudDetection: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{t('Unusual Spending Alerts')}</p>
                    <p className="text-sm text-gray-600">{t('Alert for abnormal spending patterns')}</p>
                  </div>
                  <Switch 
                    checked={safetySettings.unusualSpendingAlert}
                    onCheckedChange={(checked) => 
                      setSafetySettings({ ...safetySettings, unusualSpendingAlert: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{t('Location Tracking')}</p>
                    <p className="text-sm text-gray-600">{t('Track transaction locations')}</p>
                  </div>
                  <Switch 
                    checked={safetySettings.locationTracking}
                    onCheckedChange={(checked) => 
                      setSafetySettings({ ...safetySettings, locationTracking: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{t('Auto Lock Account')}</p>
                    <p className="text-sm text-gray-600">{t('Lock account on suspicious activity')}</p>
                  </div>
                  <Switch 
                    checked={safetySettings.autoLockAccount}
                    onCheckedChange={(checked) => 
                      setSafetySettings({ ...safetySettings, autoLockAccount: checked })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-base">{t('Spending Thresholds')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('Large Transaction Alert Threshold')} (₹)
                  </label>
                  <Input
                    type="number"
                    value={safetySettings.spendingThreshold}
                    onChange={(e) => 
                      setSafetySettings({ 
                        ...safetySettings, 
                        spendingThreshold: parseInt(e.target.value) || 0 
                      })
                    }
                    placeholder="20000"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    {t('Get alerts for transactions above this amount')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Add Contact Form Component
function AddContactForm({ onSubmit, onCancel }: { onSubmit: (data: any) => void; onCancel: () => void }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    relationship: 'family',
    priority: 'secondary'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Contact Name')}
        </label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder={t('Enter contact name')}
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Phone Number')}
        </label>
        <Input
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+91 XXXXX XXXXX"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Relationship')}
        </label>
        <Select value={formData.relationship} onValueChange={(value) => setFormData({ ...formData, relationship: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="family">{t('Family')}</SelectItem>
            <SelectItem value="spouse">{t('Spouse')}</SelectItem>
            <SelectItem value="friend">{t('Friend')}</SelectItem>
            <SelectItem value="doctor">{t('Doctor')}</SelectItem>
            <SelectItem value="emergency_service">{t('Emergency Service')}</SelectItem>
            <SelectItem value="other">{t('Other')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('Priority')}
        </label>
        <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="primary">{t('Primary')}</SelectItem>
            <SelectItem value="secondary">{t('Secondary')}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-2">
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          {t('Cancel')}
        </Button>
        <Button type="submit" className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500">
          {t('Add Contact')}
        </Button>
      </div>
    </form>
  );
}