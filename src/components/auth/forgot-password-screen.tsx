import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../language-provider';

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onResetSent: () => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onBack, onResetSent }) => {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState<'email' | 'otp' | 'reset'>('email');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('reset');
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword === confirmPassword) {
      onResetSent();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34D399] to-[#3B82F6] p-4 flex items-center justify-center">
      <div className="w-full max-w-md space-y-6">
        <Card className="bg-white/95 backdrop-blur shadow-2xl border-0">
          <CardHeader className="text-center space-y-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="p-2"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <CardTitle className="text-xl flex-1">
                {step === 'email' && t('forgotPassword')}
                {step === 'otp' && 'Verify OTP'}
                {step === 'reset' && 'Reset Password'}
              </CardTitle>
              <div className="w-9" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 'email' && (
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="text-center space-y-2">
                  <Mail className="w-12 h-12 text-[#3B82F6] mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    Enter your email or phone number to receive a reset code
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">{t('email')} / {t('phone')}</Label>
                  <Input
                    id="email"
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12"
                    placeholder="email@example.com or +91 9876543210"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-[#34D399] to-[#3B82F6] hover:from-[#10B981] hover:to-[#2563EB] text-white border-0"
                >
                  Send OTP
                </Button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div className="text-center space-y-2">
                  <Phone className="w-12 h-12 text-[#34D399] mx-auto" />
                  <p className="text-sm text-muted-foreground">
                    Enter the 6-digit code sent to {email}
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="otp">Verification Code</Label>
                  <Input
                    id="otp"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="h-12 text-center text-2xl tracking-widest"
                    placeholder="123456"
                    maxLength={6}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-[#34D399] to-[#3B82F6] hover:from-[#10B981] hover:to-[#2563EB] text-white border-0"
                >
                  Verify OTP
                </Button>

                <Button
                  variant="link"
                  onClick={() => setStep('email')}
                  className="w-full text-[#3B82F6]"
                >
                  Resend Code
                </Button>
              </form>
            )}

            {step === 'reset' && (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#34D399] to-[#3B82F6] rounded-full flex items-center justify-center mx-auto">
                    <span className="text-white text-xl">🔒</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Create a new password for your account
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New {t('password')}</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">{t('confirmPassword')}</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-12"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-gradient-to-r from-[#34D399] to-[#3B82F6] hover:from-[#10B981] hover:to-[#2563EB] text-white border-0"
                  disabled={newPassword !== confirmPassword}
                >
                  Reset Password
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};