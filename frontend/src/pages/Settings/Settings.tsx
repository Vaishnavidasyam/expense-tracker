import React, { useState } from 'react';
import { User, Bell, Shield, Moon, Database, ChevronRight, Save, Settings as SettingsIcon } from 'lucide-react';
import { AIGlassCard } from '../../components/ui/AIGlassCard';
import Button from '../../components/ui/Button';
import { useTheme } from '../../contexts/ThemeContext';
import { EditProfileModal } from '../../components/ui/EditProfileModal';
import PageHeader from '../../components/ui/PageHeader';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleExportData = () => {
    alert("Downloading your financial data backup...");
  };

  const handleConfigureSecurity = () => {
    alert("Redirecting to security configuration...");
  };

  const handleSave = () => {
    alert("All changes saved successfully.");
  };

  const handleSaveProfile = (data: { name: string; email: string; gender: 'male' | 'female' | 'other' }) => {
    console.log("Profile updated:", data);
    alert(`Profile updated for ${data.name} (${data.gender})`);
  };

  return (
    <div className="max-w-4xl mx-auto page-stack">
      <PageHeader
        eyebrow="Personal workspace"
        title="Settings"
        description="Manage your profile, experience preferences, privacy, security, and account data."
        icon={<SettingsIcon className="h-6 w-6" />}
      />

      <div className="grid grid-cols-1 gap-6">
        {/* Profile Section */}
        <AIGlassCard className="p-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className='flex items-center gap-4'>
                <div className='icon-tile'><User /></div>
                <div>
                    <h3 className='font-black'>Profile Information</h3>
                    <p className='text-sm text-text-secondary'>Update your name, email and profile picture.</p>
                </div>
            </div>
            <Button variant="ghost" onClick={() => setIsEditModalOpen(true)} rightIcon={<ChevronRight size={16}/>}>Edit</Button>
        </AIGlassCard>

        {/* Preferences Section */}
        <AIGlassCard className="p-6 space-y-2">
            <h3 className='font-black text-lg mb-4'>Preferences</h3>
            
            <div className='flex items-center justify-between rounded-2xl p-4 hover:bg-bg-secondary/60'>
                <div className='flex items-center gap-4'>
                    <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-success/10 text-success'><Bell /></div>
                    <span className='font-bold'>Push Notifications</span>
                </div>
                <input 
                    type="checkbox" 
                    checked={notifications} 
                    onChange={() => setNotifications(!notifications)} 
                    className="toggle" 
                />
            </div>

            <div className='flex items-center justify-between rounded-2xl p-4 hover:bg-bg-secondary/60'>
                <div className='flex items-center gap-4'>
                    <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-warning/10 text-warning'><Moon /></div>
                    <span className='font-bold'>Dark Mode</span>
                </div>
                <input 
                    type="checkbox" 
                    checked={theme === 'dark'} 
                    onChange={toggleTheme} 
                    className="toggle" 
                />
            </div>
        </AIGlassCard>

        {/* Security & Data */}
        <AIGlassCard className="p-6 space-y-2">
            <h3 className='font-black text-lg mb-4'>Security & Data</h3>
            
            <div className='flex flex-col gap-4 rounded-2xl p-4 hover:bg-bg-secondary/60 sm:flex-row sm:items-center sm:justify-between'>
                <div className='flex items-center gap-4'>
                    <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-danger/10 text-danger'><Shield /></div>
                    <div>
                        <span className='font-bold block'>Security Settings</span>
                        <span className='text-xs text-text-secondary'>Manage 2FA and account access.</span>
                    </div>
                </div>
                <Button variant="ghost" onClick={handleConfigureSecurity}>Configure</Button>
            </div>

            <div className='flex flex-col gap-4 rounded-2xl p-4 hover:bg-bg-secondary/60 sm:flex-row sm:items-center sm:justify-between'>
                <div className='flex items-center gap-4'>
                    <div className='icon-tile'><Database /></div>
                    <div>
                        <span className='font-bold block'>Data Backup</span>
                        <span className='text-xs text-text-secondary'>Export all your expense data.</span>
                    </div>
                </div>
                <Button variant="ghost" onClick={handleExportData}>Export Data</Button>
            </div>
        </AIGlassCard>

        <div className='flex justify-end'>
            <Button leftIcon={<Save size={16}/>} onClick={handleSave}>Save All Changes</Button>
        </div>
      </div>
      
      <EditProfileModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} onSave={handleSaveProfile} />
    </div>
  );
};

export default Settings;
