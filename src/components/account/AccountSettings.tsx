import React, { useState } from 'react';
import { 
  Shield, 
  Bell, 
  Lock, 
  Eye, 
  EyeOff,
  Smartphone,
  Download,
  Trash2,
  AlertTriangle
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Checkbox } from '@/components/ui/Checkbox';
import { Modal } from '@/components/ui/Modal';
import { toast } from 'react-hot-toast';

// Notification preferences interface
interface NotificationPreferences {
  orderUpdates: boolean;
  promotions: boolean;
  productRecommendations: boolean;
  priceDrops: boolean;
  newsletter: boolean;
  sms: boolean;
  push: boolean;
}

// Privacy settings interface
interface PrivacySettings {
  profileVisibility: 'public' | 'private';
  showReviews: boolean;
  showWishlist: boolean;
  dataSharing: boolean;
  analytics: boolean;
}

const AccountSettings: React.FC = () => {
  const { user, changePassword, logout } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'security' | 'notifications' | 'privacy' | 'data'>('security');
  
  // Security states
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [isPasswordLoading, setIsPasswordLoading] = useState(false);
  
  // Two-factor authentication
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [isEnable2FAModalOpen, setIsEnable2FAModalOpen] = useState(false);
  
  // Notifications
  const [notifications, setNotifications] = useState<NotificationPreferences>({
    orderUpdates: true,
    promotions: true,
    productRecommendations: false,
    priceDrops: true,
    newsletter: false,
    sms: false,
    push: true
  });
  
  // Privacy
  const [privacy, setPrivacy] = useState<PrivacySettings>({
    profileVisibility: 'private',
    showReviews: true,
    showWishlist: false,
    dataSharing: false,
    analytics: true
  });
  
  // Account deletion
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');

  const handlePasswordChange = async () => {
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordForm.newPassword.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }

    try {
      setIsPasswordLoading(true);
      const success = await changePassword(passwordForm.currentPassword, passwordForm.newPassword);
      
      if (success) {
        setIsChangePasswordModalOpen(false);
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        toast.success('Password changed successfully');
      }
    } catch (error) {
      toast.error('Failed to change password');
    } finally {
      setIsPasswordLoading(false);
    }
  };

  const handleNotificationChange = (key: keyof NotificationPreferences, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [key]: value
    }));
    // TODO: Save to backend
    toast.success('Notification preferences updated');
  };

  const handlePrivacyChange = (key: keyof PrivacySettings, value: any) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: value
    }));
    // TODO: Save to backend
    toast.success('Privacy settings updated');
  };

  const handleEnable2FA = () => {
    // TODO: Implement 2FA setup
    setIs2FAEnabled(true);
    setIsEnable2FAModalOpen(false);
    toast.success('Two-factor authentication enabled');
  };

  const handleDisable2FA = () => {
    // TODO: Implement 2FA disable
    setIs2FAEnabled(false);
    toast.success('Two-factor authentication disabled');
  };

  const handleExportData = () => {
    // TODO: Implement data export
    toast.success('Data export request submitted. You will receive an email shortly.');
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmation !== 'DELETE') {
      toast.error('Please type DELETE to confirm');
      return;
    }

    // TODO: Implement account deletion
    toast.success('Account deletion request submitted');
    setIsDeleteModalOpen(false);
    logout();
  };

  const tabs = [
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Lock },
    { id: 'data', label: 'Data & Storage', icon: Download }
  ];

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Account Settings</h2>
        <p className="text-gray-600 mt-1">Manage your account security and preferences</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Security Tab */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          {/* Password */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Password</h3>
                <p className="text-sm text-gray-600">Change your account password</p>
              </div>
              <Button onClick={() => setIsChangePasswordModalOpen(true)}>
                Change Password
              </Button>
            </div>
            <p className="text-sm text-gray-500">
              Last changed: {user.updatedAt ? new Date(user.updatedAt).toLocaleDateString() : 'Never'}
            </p>
          </Card>

          {/* Two-Factor Authentication */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-600">
                  Add an extra layer of security to your account
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium ${is2FAEnabled ? 'text-green-600' : 'text-gray-500'}`}>
                  {is2FAEnabled ? 'Enabled' : 'Disabled'}
                </span>
                {is2FAEnabled ? (
                  <Button variant="outline" onClick={handleDisable2FA}>
                    Disable
                  </Button>
                ) : (
                  <Button onClick={() => setIsEnable2FAModalOpen(true)}>
                    Enable
                  </Button>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Smartphone className="h-4 w-4" />
              <span>Use your phone to verify your identity</span>
            </div>
          </Card>

          {/* Login Sessions */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Sessions</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Current Device</p>
                  <p className="text-sm text-gray-600">Chrome on Windows • Last active now</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm text-green-600">Active</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Notifications</h3>
            <div className="space-y-4">
              {Object.entries({
                orderUpdates: 'Order updates and shipping notifications',
                promotions: 'Promotional offers and discounts',
                productRecommendations: 'Product recommendations based on your interests',
                priceDrops: 'Price drop alerts for wishlist items',
                newsletter: 'Weekly newsletter with latest products'
              }).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{label}</p>
                  </div>
                  <Checkbox
                    checked={notifications[key as keyof NotificationPreferences]}
                    onChange={(e) => handleNotificationChange(key as keyof NotificationPreferences, e.target.checked)}
                  />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Notifications</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">SMS Notifications</p>
                  <p className="text-sm text-gray-600">Receive important updates via SMS</p>
                </div>
                <Checkbox
                  checked={notifications.sms}
                  onChange={(e) => handleNotificationChange('sms', e.target.checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Push Notifications</p>
                  <p className="text-sm text-gray-600">Browser notifications for important updates</p>
                </div>
                <Checkbox
                  checked={notifications.push}
                  onChange={(e) => handleNotificationChange('push', e.target.checked)}
                />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Privacy Tab */}
      {activeTab === 'privacy' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Privacy</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Visibility
                </label>
                <select
                  value={privacy.profileVisibility}
                  onChange={(e) => handlePrivacyChange('profileVisibility', e.target.value)}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="public">Public - Anyone can see your profile</option>
                  <option value="private">Private - Only you can see your profile</option>
                </select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Show Reviews</p>
                  <p className="text-sm text-gray-600">Allow others to see your product reviews</p>
                </div>
                <Checkbox
                  checked={privacy.showReviews}
                  onChange={(e) => handlePrivacyChange('showReviews', e.target.checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Show Wishlist</p>
                  <p className="text-sm text-gray-600">Allow others to see your wishlist</p>
                </div>
                <Checkbox
                  checked={privacy.showWishlist}
                  onChange={(e) => handlePrivacyChange('showWishlist', e.target.checked)}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Usage</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Data Sharing</p>
                  <p className="text-sm text-gray-600">Share anonymized data to improve our services</p>
                </div>
                <Checkbox
                  checked={privacy.dataSharing}
                  onChange={(e) => handlePrivacyChange('dataSharing', e.target.checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Analytics</p>
                  <p className="text-sm text-gray-600">Help us improve by sharing usage analytics</p>
                </div>
                <Checkbox
                  checked={privacy.analytics}
                  onChange={(e) => handlePrivacyChange('analytics', e.target.checked)}
                />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Data & Storage Tab */}
      {activeTab === 'data' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Export</h3>
            <p className="text-gray-600 mb-4">
              Download a copy of your account data including orders, reviews, and preferences.
            </p>
            <Button onClick={handleExportData} className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export My Data
            </Button>
          </Card>

          <Card className="p-6 border-red-200">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600" />
              <h3 className="text-lg font-semibold text-red-900">Danger Zone</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <Button 
              variant="destructive" 
              onClick={() => setIsDeleteModalOpen(true)}
              className="flex items-center gap-2"
            >
              <Trash2 className="h-4 w-4" />
              Delete Account
            </Button>
          </Card>
        </div>
      )}

      {/* Change Password Modal */}
      <Modal
        isOpen={isChangePasswordModalOpen}
        onClose={() => setIsChangePasswordModalOpen(false)}
        title="Change Password"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Password
            </label>
            <div className="relative">
              <Input
                type={showPasswords.current ? 'text' : 'password'}
                value={passwordForm.currentPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowPasswords(prev => ({ ...prev, current: !prev.current }))}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showPasswords.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <div className="relative">
              <Input
                type={showPasswords.new ? 'text' : 'password'}
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                placeholder="Enter new password"
              />
              <button
                type="button"
                onClick={() => setShowPasswords(prev => ({ ...prev, new: !prev.new }))}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showPasswords.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <Input
                type={showPasswords.confirm ? 'text' : 'password'}
                value={passwordForm.confirmPassword}
                onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                placeholder="Confirm new password"
              />
              <button
                type="button"
                onClick={() => setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                {showPasswords.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => setIsChangePasswordModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handlePasswordChange}
              disabled={isPasswordLoading || !passwordForm.currentPassword || !passwordForm.newPassword}
              className="flex-1"
            >
              {isPasswordLoading ? 'Changing...' : 'Change Password'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Enable 2FA Modal */}
      <Modal
        isOpen={isEnable2FAModalOpen}
        onClose={() => setIsEnable2FAModalOpen(false)}
        title="Enable Two-Factor Authentication"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Two-factor authentication functionality will be implemented soon.
          </p>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setIsEnable2FAModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button onClick={handleEnable2FA} className="flex-1">
              Enable 2FA
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Account"
        size="md"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg">
            <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0" />
            <div>
              <p className="font-medium text-red-900">This action cannot be undone</p>
              <p className="text-sm text-red-700">
                This will permanently delete your account and all associated data.
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type DELETE to confirm
            </label>
            <Input
              value={deleteConfirmation}
              onChange={(e) => setDeleteConfirmation(e.target.value)}
              placeholder="DELETE"
            />
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteAccount}
              disabled={deleteConfirmation !== 'DELETE'}
              className="flex-1"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { AccountSettings };