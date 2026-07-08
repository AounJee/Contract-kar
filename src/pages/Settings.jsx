import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Lock, Bell, Shield, Globe, Moon, Sun, Camera, Save, ChevronRight, ArrowLeft, LogOut, Eye, EyeOff, Trash2, CreditCard, FileText, Star, CheckCircle, AlertTriangle, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Profile state
  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    whatsapp: user?.whatsapp || '',
    city: user?.city || '',
    area: '',
    bio: '',
    language: 'en',
  });

  // Re-sync when user context loads independently
  useEffect(() => {
    if (user) {
      setProfile(prev => ({
        ...prev,
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
        whatsapp: user.whatsapp || '',
        city: user.city || ''
      }));
    }
  }, [user]);

  // Notification state
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: false,
    jobAlerts: true,
    messageAlerts: true,
    promotions: false,
    weeklyDigest: true,
  });

  // Security state
  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactor: false,
  });

  // Privacy state
  const [privacy, setPrivacy] = useState({
    profileVisibility: 'public',
    showPhone: false,
    showEmail: true,
    showLocation: true,
    allowMessages: true,
  });

  const updateProfile = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const updateNotification = (field) => {
    setNotifications(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveError('');
    let success = false;
    try {
      if (activeTab === 'profile') {
        const res = await fetch('/api/auth/me', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: profile.fullName,
            phone: profile.phone,
            whatsapp: profile.whatsapp,
            city: profile.city
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to update profile');
        success = true;
      } else if (activeTab === 'security') {
        if (!security.currentPassword || !security.newPassword) {
          throw new Error('Please fill all password fields');
        }
        if (security.newPassword !== security.confirmPassword) {
          throw new Error('New passwords do not match');
        }
        const res = await fetch('/api/auth/password', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            currentPassword: security.currentPassword,
            newPassword: security.newPassword
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to update password');
        setSecurity({ currentPassword: '', newPassword: '', confirmPassword: '', twoFactor: security.twoFactor });
        success = true;
      } else {
        // UI settings only
        success = true;
      }

      if (success) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass = "w-full bg-surface-container-low border-none rounded-xl p-4 text-base focus:ring-2 focus:ring-primary/20 placeholder:text-stone-400 transition-all duration-200";
  const labelClass = "block text-xs font-bold uppercase tracking-widest text-on-surface-variant ml-1 mb-2";

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'privacy', label: 'Privacy', icon: Eye },
    { id: 'preferences', label: 'Preferences', icon: Globe },
  ];

  const ToggleSwitch = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1 mr-4">
        <p className="text-sm font-bold text-on-surface">{label}</p>
        {description && <p className="text-xs text-on-surface-variant mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        onClick={onChange}
        className={`relative w-12 h-7 rounded-full transition-all duration-300 ${enabled ? 'bg-primary' : 'bg-surface-container-highest'}`}
      >
        <span className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300 ${enabled ? 'left-6' : 'left-1'}`} />
      </button>
    </div>
  );

  // ========== PROFILE TAB ==========
  const renderProfile = () => (
    <div className="space-y-8">
      {/* Avatar Section */}
      <div className="flex items-center gap-6">
        <div className="relative group">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-4 border-surface-container-high">
            <span className="material-symbols-outlined text-5xl text-primary">account_circle</span>
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
            <Camera className="w-4 h-4" />
          </button>
        </div>
        <div>
          <h3 className="font-headline text-xl font-bold text-on-surface">{profile.fullName}</h3>
          <p className="text-sm text-on-surface-variant">{profile.email}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">
              <CheckCircle className="w-3 h-3" /> Verified
            </span>
            <span className="text-[10px] text-on-surface-variant">Member since Jan 2024</span>
          </div>
        </div>
      </div>

      {/* Personal Details */}
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Full Name</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                value={profile.fullName}
                onChange={(e) => updateProfile('fullName', e.target.value)}
                type="text"
              />
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Email Address</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12 bg-surface-container-highest opacity-70 cursor-not-allowed`}
                value={profile.email}
                disabled={true}
                type="email"
                title="Email cannot be changed"
              />
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Phone Number</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                value={profile.phone}
                onChange={(e) => updateProfile('phone', e.target.value)}
                type="tel"
              />
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
          <div>
            <label className={labelClass}>WhatsApp Number</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                value={profile.whatsapp}
                onChange={(e) => updateProfile('whatsapp', e.target.value)}
                type="tel"
              />
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/60 w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>City</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12`}
                value={profile.city}
                onChange={(e) => updateProfile('city', e.target.value)}
                type="text"
              />
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Area / Neighborhood</label>
            <input 
              className={inputClass}
              value={profile.area}
              onChange={(e) => updateProfile('area', e.target.value)}
              type="text"
              placeholder="e.g., Gulberg III, DHA Phase 5"
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Bio / About You</label>
          <textarea 
            className={inputClass}
            value={profile.bio}
            onChange={(e) => updateProfile('bio', e.target.value)}
            rows="4"
            placeholder="Tell others about yourself..."
          ></textarea>
          <p className="text-xs text-on-surface-variant ml-1 mt-1">{profile.bio.length}/300 characters</p>
        </div>
      </div>
    </div>
  );

  // ========== NOTIFICATIONS TAB ==========
  const renderNotifications = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Communication Channels</h3>
        <p className="text-sm text-on-surface-variant mb-4">Choose how you want to be notified</p>
        <div className="bg-surface-container-low rounded-xl p-5 space-y-1 divide-y divide-outline-variant/10">
          <ToggleSwitch 
            enabled={notifications.emailNotifications} 
            onChange={() => updateNotification('emailNotifications')}
            label="Email Notifications"
            description="Receive updates via your email address"
          />
          <ToggleSwitch 
            enabled={notifications.smsNotifications} 
            onChange={() => updateNotification('smsNotifications')}
            label="SMS Notifications"
            description="Get text messages for urgent updates"
          />
          <ToggleSwitch 
            enabled={notifications.pushNotifications} 
            onChange={() => updateNotification('pushNotifications')}
            label="Push Notifications"
            description="Browser notifications for real-time alerts"
          />
        </div>
      </div>

      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Alert Types</h3>
        <p className="text-sm text-on-surface-variant mb-4">Customize which alerts you receive</p>
        <div className="bg-surface-container-low rounded-xl p-5 space-y-1 divide-y divide-outline-variant/10">
          <ToggleSwitch 
            enabled={notifications.jobAlerts} 
            onChange={() => updateNotification('jobAlerts')}
            label="Job Alerts"
            description="New jobs matching your skills or area"
          />
          <ToggleSwitch 
            enabled={notifications.messageAlerts} 
            onChange={() => updateNotification('messageAlerts')}
            label="Message Alerts"
            description="When someone sends you a message"
          />
          <ToggleSwitch 
            enabled={notifications.promotions} 
            onChange={() => updateNotification('promotions')}
            label="Promotions & Offers"
            description="Special deals and platform announcements"
          />
          <ToggleSwitch 
            enabled={notifications.weeklyDigest} 
            onChange={() => updateNotification('weeklyDigest')}
            label="Weekly Digest"
            description="Summary of activity and opportunities each week"
          />
        </div>
      </div>
    </div>
  );

  // ========== SECURITY TAB ==========
  const renderSecurity = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Change Password</h3>
        <p className="text-sm text-on-surface-variant mb-4">Update your password regularly for security</p>
        <div className="bg-surface-container-low rounded-xl p-5 space-y-4">
          <div>
            <label className={labelClass}>Current Password</label>
            <div className="relative">
              <input 
                className={`${inputClass} pl-12 pr-12`}
                value={security.currentPassword}
                onChange={(e) => setSecurity(prev => ({ ...prev, currentPassword: e.target.value }))}
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter current password"
              />
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <div>
            <label className={labelClass}>New Password</label>
            <input 
              className={`${inputClass} pl-12`}
              value={security.newPassword}
              onChange={(e) => setSecurity(prev => ({ ...prev, newPassword: e.target.value }))}
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className={labelClass}>Confirm New Password</label>
            <input 
              className={`${inputClass} pl-12`}
              value={security.confirmPassword}
              onChange={(e) => setSecurity(prev => ({ ...prev, confirmPassword: e.target.value }))}
              type={showPassword ? 'text' : 'password'}
              placeholder="Confirm new password"
            />
          </div>
          <button 
            type="button"
            onClick={handleSave}
            className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold text-sm hover:shadow-lg active:scale-95 transition-all"
          >
            Update Password
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Two-Factor Authentication</h3>
        <p className="text-sm text-on-surface-variant mb-4">Add an extra layer of security to your account</p>
        <div className="bg-surface-container-low rounded-xl p-5">
          <ToggleSwitch 
            enabled={security.twoFactor} 
            onChange={() => setSecurity(prev => ({ ...prev, twoFactor: !prev.twoFactor }))}
            label="Enable 2FA"
            description="Require a verification code when logging in from new devices"
          />
          {security.twoFactor && (
            <div className="mt-3 bg-primary/5 rounded-xl p-4 border border-primary/10">
              <p className="text-sm text-on-surface">Verification codes will be sent to <span className="font-bold">{profile.phone}</span></p>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Active Sessions</h3>
        <p className="text-sm text-on-surface-variant mb-4">Devices currently logged into your account</p>
        <div className="bg-surface-container-low rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Globe className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">Chrome · Windows</p>
                <p className="text-xs text-on-surface-variant">Lahore, PK · Current session</p>
              </div>
            </div>
            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-bold">Active</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                <Phone className="w-5 h-5 text-on-surface-variant" />
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">Safari · iPhone</p>
                <p className="text-xs text-on-surface-variant">Lahore, PK · 2 days ago</p>
              </div>
            </div>
            <button className="text-xs text-error font-bold hover:underline">Revoke</button>
          </div>
        </div>
      </div>
    </div>
  );

  // ========== PRIVACY TAB ==========
  const renderPrivacy = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Profile Visibility</h3>
        <p className="text-sm text-on-surface-variant mb-4">Control who can see your profile</p>
        <div className="bg-surface-container-low rounded-xl p-5 space-y-3">
          {['public', 'verified_only', 'private'].map(opt => (
            <button
              key={opt}
              type="button"
              onClick={() => setPrivacy(prev => ({ ...prev, profileVisibility: opt }))}
              className={`w-full p-4 rounded-xl text-left border-2 transition-all ${
                privacy.profileVisibility === opt
                  ? 'border-primary bg-primary/5'
                  : 'border-outline-variant/15 hover:border-primary/30'
              }`}
            >
              <p className="font-bold text-sm text-on-surface capitalize">{opt.replace('_', ' ')}</p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {opt === 'public' && 'Anyone can view your profile and contact you'}
                {opt === 'verified_only' && 'Only verified Contract-kar members can see your profile'}
                {opt === 'private' && 'Your profile is hidden from search results'}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Information Sharing</h3>
        <p className="text-sm text-on-surface-variant mb-4">Choose what information is visible on your profile</p>
        <div className="bg-surface-container-low rounded-xl p-5 space-y-1 divide-y divide-outline-variant/10">
          <ToggleSwitch 
            enabled={privacy.showPhone} 
            onChange={() => setPrivacy(prev => ({ ...prev, showPhone: !prev.showPhone }))}
            label="Show Phone Number"
            description="Display your phone number on your public profile"
          />
          <ToggleSwitch 
            enabled={privacy.showEmail} 
            onChange={() => setPrivacy(prev => ({ ...prev, showEmail: !prev.showEmail }))}
            label="Show Email Address"
            description="Display your email on your public profile"
          />
          <ToggleSwitch 
            enabled={privacy.showLocation} 
            onChange={() => setPrivacy(prev => ({ ...prev, showLocation: !prev.showLocation }))}
            label="Show Location"
            description="Display your city and area on your profile"
          />
          <ToggleSwitch 
            enabled={privacy.allowMessages} 
            onChange={() => setPrivacy(prev => ({ ...prev, allowMessages: !prev.allowMessages }))}
            label="Allow Direct Messages"
            description="Let other users send you messages directly"
          />
        </div>
      </div>

      {/* Danger Zone */}
      <div>
        <h3 className="font-headline text-lg font-bold text-error mb-1">Danger Zone</h3>
        <p className="text-sm text-on-surface-variant mb-4">Irreversible actions on your account</p>
        <div className="bg-error/5 rounded-xl p-5 border border-error/15">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-on-surface">Delete Account</p>
              <p className="text-xs text-on-surface-variant">Permanently delete your account and all data. This cannot be undone.</p>
            </div>
            <button 
              type="button"
              onClick={() => setShowDeleteModal(true)}
              className="px-4 py-2 rounded-full border-2 border-error text-error font-bold text-sm hover:bg-error hover:text-on-error transition-all active:scale-95"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // ========== PREFERENCES TAB ==========
  const renderPreferences = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Language</h3>
        <p className="text-sm text-on-surface-variant mb-4">Choose your preferred language</p>
        <div className="bg-surface-container-low rounded-xl p-5">
          <select 
            className={inputClass}
            value={profile.language}
            onChange={(e) => updateProfile('language', e.target.value)}
          >
            <option value="en">English</option>
            <option value="ur">اردو (Urdu)</option>
            <option value="pa">پنجابی (Punjabi)</option>
            <option value="ps">پشتو (Pashto)</option>
            <option value="sd">سندھی (Sindhi)</option>
          </select>
        </div>
      </div>

      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Appearance</h3>
        <p className="text-sm text-on-surface-variant mb-4">Customize how Contract-kar looks</p>
        <div className="bg-surface-container-low rounded-xl p-5">
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDarkMode(false)}
              className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                !darkMode ? 'border-primary bg-primary/5' : 'border-outline-variant/15 hover:border-primary/30'
              }`}
            >
              <Sun className={`w-6 h-6 ${!darkMode ? 'text-primary' : 'text-on-surface-variant'}`} />
              <div className="text-left">
                <p className="font-bold text-sm">Light</p>
                <p className="text-[10px] text-on-surface-variant">Default theme</p>
              </div>
            </button>
            <button
              type="button"
              disabled
              title="Dark mode is coming soon"
              className="relative flex items-center gap-3 p-4 rounded-xl border-2 border-outline-variant/15 opacity-60 cursor-not-allowed"
            >
              <Moon className="w-6 h-6 text-on-surface-variant" />
              <div className="text-left">
                <p className="font-bold text-sm">Dark</p>
                <p className="text-[10px] text-on-surface-variant">Easy on the eyes</p>
              </div>
              <span className="absolute top-2 right-2 text-[9px] font-bold uppercase tracking-wider bg-secondary/15 text-secondary px-1.5 py-0.5 rounded-full">Soon</span>
            </button>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Currency</h3>
        <p className="text-sm text-on-surface-variant mb-4">Your preferred currency display</p>
        <div className="bg-surface-container-low rounded-xl p-5">
          <select className={inputClass}>
            <option value="PKR">PKR — Pakistani Rupee (₨)</option>
            <option value="USD">USD — US Dollar ($)</option>
            <option value="GBP">GBP — British Pound (£)</option>
            <option value="AED">AED — UAE Dirham (د.إ)</option>
          </select>
        </div>
      </div>

      <div>
        <h3 className="font-headline text-lg font-bold text-on-surface mb-1">Data & Storage</h3>
        <p className="text-sm text-on-surface-variant mb-4">Manage your cached data</p>
        <div className="bg-surface-container-low rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-on-surface">Clear Search History</p>
              <p className="text-xs text-on-surface-variant">Remove all saved searches</p>
            </div>
            <button className="px-4 py-2 rounded-full border border-outline-variant text-sm font-bold text-on-surface-variant hover:text-primary hover:border-primary transition-all">
              Clear
            </button>
          </div>
          <hr className="border-outline-variant/10" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-on-surface">Download My Data</p>
              <p className="text-xs text-on-surface-variant">Get a copy of all your data</p>
            </div>
            <button className="px-4 py-2 rounded-full border border-outline-variant text-sm font-bold text-on-surface-variant hover:text-primary hover:border-primary transition-all">
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <main className="pt-28 pb-20 px-6 max-w-5xl mx-auto">
      {/* Header — matches Browse/PostJob italic headline style */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="text-left">
          <button 
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-sm font-bold text-on-surface-variant hover:text-primary transition-colors group mb-4"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <h1 className="font-headline italic text-4xl md:text-5xl text-primary tracking-tight mb-2">Account Settings</h1>
          <p className="text-on-surface-variant font-medium">Manage your profile, security, and preferences.</p>
        </div>
        <div className="urdu-text text-secondary text-3xl leading-relaxed text-right">
          ترتیبات
        </div>
      </div>

      {/* Tab Navigation + Content */}
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <aside className="md:w-60 shrink-0">
          <nav className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden md:sticky md:top-28">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-5 py-4 text-left text-sm font-bold transition-all ${
                    activeTab === tab.id
                      ? 'bg-primary/5 text-primary border-l-4 border-primary'
                      : 'text-on-surface-variant hover:bg-surface-container-low border-l-4 border-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
            <hr className="border-outline-variant/10" />
            <button
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="w-full flex items-center gap-3 px-5 py-4 text-left text-sm font-bold text-error hover:bg-error/5 transition-colors border-l-4 border-transparent"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </nav>
        </aside>

        {/* Content Area */}
        <div className="flex-1 bg-surface-container-lowest rounded-xl p-8 md:p-10 shadow-sm border border-outline-variant/10">
          {activeTab === 'profile' && renderProfile()}
          {activeTab === 'notifications' && renderNotifications()}
          {activeTab === 'security' && renderSecurity()}
          {activeTab === 'privacy' && renderPrivacy()}
          {activeTab === 'preferences' && renderPreferences()}

          {/* Save Button */}
          <div className="mt-10 pt-6 border-t border-outline-variant/15 flex items-center justify-between">
            <p className="text-xs text-on-surface-variant">Changes are saved manually. Don't forget to save!</p>
            <button 
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-3 rounded-full font-bold text-sm shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className={`w-4 h-4 ${isSaving ? 'animate-spin' : ''}`} />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* Saved Toast Notification */}
      {saved && (
        <div className="fixed bottom-8 right-8 bg-primary text-on-primary px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up z-50">
          <CheckCircle className="w-5 h-5" />
          <span className="font-bold text-sm">Settings saved successfully!</span>
        </div>
      )}
      
      {saveError && (
        <div className="fixed bottom-8 right-8 bg-error text-on-error px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-up z-50">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-bold text-sm">{saveError}</span>
          <button onClick={() => setSaveError('')} className="bg-white/20 p-1 rounded-full hover:bg-white/30 transition-colors ml-2"><X className="w-4 h-4"/></button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-surface-container-lowest rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-error/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-error" />
                </div>
                <h3 className="font-headline text-xl font-bold text-on-surface">Delete Account</h3>
              </div>
              <button onClick={() => setShowDeleteModal(false)} className="text-on-surface-variant hover:text-on-surface transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-on-surface-variant mb-6">
              This will permanently delete your account, including all your jobs, reviews, and messages. This action is <span className="font-bold text-error">irreversible</span>.
            </p>
            <div className="mb-6">
              <label className={labelClass}>Type "DELETE" to confirm</label>
              <input className={inputClass} type="text" placeholder="Type DELETE" />
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-3 rounded-full border-2 border-outline-variant text-on-surface font-bold text-sm hover:bg-surface-container-low transition-all"
              >
                Cancel
              </button>
              <button className="flex-1 py-3 rounded-full bg-error text-on-error font-bold text-sm hover:shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete Account
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Settings;
