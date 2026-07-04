import { useState } from 'react';
import { DashboardShell } from '../../components/layout/DashboardShell';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { useProfileQuery, useUpdateProfileMutation, useDeleteAccountMutation } from '../../hooks/useProfile';
import { useAuth } from '../../hooks/useAuth';
import { ShieldCheck, User, Save, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateProfileSchema, changePasswordSchema, type UpdateProfileFormData, type ChangePasswordFormData } from '../../lib/validations/auth';
import { useUIStore } from '../../stores/uiStore';

export function SettingsPage() {
  const { data: profile, isLoading } = useProfileQuery();
  const { mutateAsync: updateProfile } = useUpdateProfileMutation();
  const { mutateAsync: deleteAccount } = useDeleteAccountMutation();
  const { updatePassword } = useAuth();

  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'account'>('profile');

  // Profile Form
  const { register: registerProfile, handleSubmit: handleProfileSubmit, formState: { errors: profileErrors, isSubmitting: isProfileSubmitting } } = useForm<UpdateProfileFormData>({
    resolver: zodResolver(updateProfileSchema),
    values: {
      displayName: profile?.display_name || '',
      username: profile?.username || '',
      avatarUrl: profile?.avatar_url || '',
    }
  });

  const onProfileSubmit = async (data: UpdateProfileFormData) => {
    try {
      await updateProfile({ 
        display_name: data.displayName, 
        username: data.username,
        avatar_url: data.avatarUrl 
      });
      toast.success('Profile updated successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update profile');
    }
  };

  // Password Form
  const { register: registerPassword, handleSubmit: handlePasswordSubmit, reset: resetPasswordForm, formState: { errors: passwordErrors, isSubmitting: isPasswordSubmitting } } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onPasswordSubmit = async (data: ChangePasswordFormData) => {
    try {
      await updatePassword(data.newPassword);
      toast.success('Password updated successfully');
      resetPasswordForm();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update password');
    }
  };

  const { openConfirmModal } = useUIStore();

  const handleDeleteAccount = () => {
    openConfirmModal(
      'Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone and will sign you out immediately.',
      async () => {
        try {
          await deleteAccount();
        } catch (error: any) {
          toast.error(error.message || 'Failed to delete account');
        }
      }
    );
  };

  if (isLoading) {
    return (
      <DashboardShell>
        <div className="animate-pulse flex flex-col gap-8">
          <div className="h-8 bg-white/10 rounded w-1/4"></div>
          <div className="h-64 bg-white/[0.02] rounded-xl border border-white/5"></div>
        </div>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell>
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-white/50 mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Tabs */}
        <div className="md:col-span-3 flex flex-col gap-2">
          <button
            onClick={() => setActiveTab('profile')}
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'profile' ? 'bg-primary-500/10 text-primary-400' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'security' ? 'bg-primary-500/10 text-primary-400' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
          >
            Security
          </button>
          <button
            onClick={() => setActiveTab('account')}
            className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'account' ? 'bg-red-500/10 text-red-400' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}
          >
            Account
          </button>
        </div>

        {/* Content */}
        <div className="md:col-span-9">
          {activeTab === 'profile' && (
            <Card className="flex flex-col gap-6">
              <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                <User className="w-5 h-5 text-white/50" />
                <h3 className="font-semibold text-white">Profile Details</h3>
              </div>
              <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-5 max-w-md">
                <Input
                  label="Display Name"
                  {...registerProfile('displayName')}
                  error={profileErrors.displayName?.message}
                />
                <Input
                  label="Username"
                  {...registerProfile('username')}
                  error={profileErrors.username?.message}
                  placeholder="e.g. johndoe"
                />
                <Input
                  label="Avatar URL (Optional)"
                  {...registerProfile('avatarUrl')}
                  error={profileErrors.avatarUrl?.message}
                  placeholder="https://example.com/avatar.png"
                />
                <Button type="submit" disabled={isProfileSubmitting} className="gap-2">
                  <Save className="w-4 h-4" />
                  {isProfileSubmitting ? 'Saving...' : 'Save Changes'}
                </Button>
              </form>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="flex flex-col gap-6">
              <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                <ShieldCheck className="w-5 h-5 text-white/50" />
                <h3 className="font-semibold text-white">Security</h3>
              </div>
              <form onSubmit={handlePasswordSubmit(onPasswordSubmit)} className="space-y-5 max-w-md">
                <Input
                  label="New Password"
                  type="password"
                  {...registerPassword('newPassword')}
                  error={passwordErrors.newPassword?.message}
                />
                <Input
                  label="Confirm New Password"
                  type="password"
                  {...registerPassword('confirmNewPassword')}
                  error={passwordErrors.confirmNewPassword?.message}
                />
                <Button type="submit" disabled={isPasswordSubmitting} className="gap-2">
                  <ShieldCheck className="w-4 h-4" />
                  {isPasswordSubmitting ? 'Updating...' : 'Update Password'}
                </Button>
              </form>
            </Card>
          )}

          {activeTab === 'account' && (
            <div className="flex flex-col gap-8">
              <Card className="flex flex-col gap-6">
                <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                  <User className="w-5 h-5 text-white/50" />
                  <h3 className="font-semibold text-white">Account Details</h3>
                </div>
                <div className="space-y-4 max-w-md text-sm">
                  <div>
                    <div className="text-white/50 mb-1">User ID</div>
                    <div className="text-white/90 font-mono bg-white/5 px-3 py-2 rounded-lg">{profile?.id || '—'}</div>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Email Address</div>
                    <div className="text-white/90 bg-white/5 px-3 py-2 rounded-lg">{profile?.email || '—'}</div>
                  </div>
                  <div>
                    <div className="text-white/50 mb-1">Authentication Provider</div>
                    <div className="text-white/90 capitalize bg-white/5 px-3 py-2 rounded-lg">{profile?.provider || '—'}</div>
                  </div>
                </div>
              </Card>

              <Card className="flex flex-col gap-6 border-red-500/20">
                <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                  <Trash2 className="w-5 h-5 text-red-400" />
                  <h3 className="font-semibold text-white">Danger Zone</h3>
                </div>
                <div>
                  <p className="text-white/70 text-sm mb-4">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <Button 
                    variant="outline" 
                    onClick={handleDeleteAccount}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10 gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Account
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
