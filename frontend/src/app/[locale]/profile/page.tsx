'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/context/AuthContext';
import { usersAPI, uploadAPI } from '@/lib/api';
import { toast } from 'react-toastify';
import { FaCamera, FaUser, FaPhone, FaMapMarkerAlt, FaLock, FaCalendarAlt, FaEye, FaEyeSlash } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import Image from 'next/image';
import Link from 'next/link';

export default function ProfilePage() {
  const t = useTranslations('profile');
  const { user, updateUser } = useAuth();

  // Profile form state
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    bio: '',
  });
  const [avatar, setAvatar] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Password form state
  const [pwForm, setPwForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
  });
  const [savingPw, setSavingPw] = useState(false);
  const [showPw, setShowPw] = useState({ current: false, new: false, confirm: false });
  const [pwOpen, setPwOpen] = useState(false);

  // Sync user data into form when loaded
  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        bio: user.bio || '',
      });
      setAvatar(user.avatar || '');
    }
  }, [user]);

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">{t('loginRequired')}</p>
        <Link href="/login" className="btn-primary">{t('login' as any)}</Link>
      </div>
    );
  }

  // --- Avatar upload ---
  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingAvatar(true);
    try {
      const res = await uploadAPI.uploadImage(file);
      const url: string = res.data.data.url;
      setAvatar(url);
      // Save immediately so the avatar persists
      await usersAPI.updateProfile({ avatar: url });
      await updateUser({ avatar: url });
    } catch {
      toast.error('Tải ảnh thất bại. Vui lòng thử lại.');
    } finally {
      setUploadingAvatar(false);
    }
  };

  // --- Save profile ---
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateUser({
        name: form.name,
        phone: form.phone,
        address: form.address,
        bio: form.bio,
        avatar,
      });
    } catch {
      // toast is handled in AuthContext
    } finally {
      setSavingProfile(false);
    }
  };

  // --- Save password ---
  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmNewPassword) {
      toast.error(t('passwordMismatch'));
      return;
    }
    setSavingPw(true);
    try {
      await usersAPI.changePassword({
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      toast.success(t('passwordSuccess'));
      setPwForm({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
      setPwOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Đổi mật khẩu thất bại');
    } finally {
      setSavingPw(false);
    }
  };

  const memberSince = user._id
    ? new Date(parseInt(user._id.substring(0, 8), 16) * 1000).toLocaleDateString('vi-VN', {
        year: 'numeric', month: 'long',
      })
    : '';

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">{t('title')}</h1>
        <p className="text-gray-500 mb-8">{t('subtitle')}</p>

        {/* Avatar + identity card */}
        <div className="card p-6 mb-6 flex flex-col sm:flex-row items-center gap-6">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-primary-100 shadow-md bg-primary-50">
              {avatar && !avatar.includes('cloudinary.com/demo') ? (
                <Image
                  src={avatar}
                  alt={user.name}
                  width={112}
                  height={112}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-400 to-primary-600">
                  <span className="text-white text-4xl font-bold">{user.name?.charAt(0).toUpperCase()}</span>
                </div>
              )}
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingAvatar}
              className="absolute bottom-0 right-0 w-9 h-9 bg-primary-600 hover:bg-primary-700 text-white rounded-full flex items-center justify-center shadow-md transition-colors disabled:opacity-60"
              title={t('changeAvatar')}
            >
              {uploadingAvatar ? (
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              ) : (
                <FaCamera className="text-sm" />
              )}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          </div>

          {/* Identity */}
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-gray-500 text-sm mt-0.5">{user.email}</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
              <span className="inline-flex items-center gap-1 text-xs bg-primary-50 text-primary-700 px-3 py-1 rounded-full font-medium border border-primary-100">
                <FaUser className="text-xs" />
                {user.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}
              </span>
              {memberSince && (
                <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  <FaCalendarAlt className="text-xs" /> {t('memberSince')} {memberSince}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Profile form */}
        <form onSubmit={handleSaveProfile} className="card p-6 mb-6 space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              <FaUser className="inline mr-1.5 text-primary-500" /> {t('name')}
            </label>
            <input
              type="text"
              className="input-field"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              required
            />
          </div>

          {/* Email (read-only) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              <MdEmail className="inline mr-1.5 text-primary-500" /> {t('email')}
            </label>
            <input
              type="email"
              className="input-field bg-gray-50 text-gray-400 cursor-not-allowed"
              value={user.email}
              readOnly
            />
            <p className="text-xs text-gray-400 mt-1">{t('emailNote')}</p>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              <FaPhone className="inline mr-1.5 text-primary-500" /> {t('phone')}
            </label>
            <input
              type="tel"
              className="input-field"
              placeholder={t('phonePlaceholder')}
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              <FaMapMarkerAlt className="inline mr-1.5 text-primary-500" /> {t('address')}
            </label>
            <input
              type="text"
              className="input-field"
              placeholder={t('addressPlaceholder')}
              value={form.address}
              onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              {t('bio')}
            </label>
            <textarea
              className="input-field resize-none"
              rows={3}
              placeholder={t('bioPlaceholder')}
              maxLength={300}
              value={form.bio}
              onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
            />
            <p className="text-xs text-gray-400 mt-1 text-right">{form.bio.length}/300</p>
          </div>

          <button type="submit" disabled={savingProfile} className="btn-primary w-full">
            {savingProfile ? t('saving') : t('save')}
          </button>
        </form>

        {/* Change password */}
        <div className="card mb-8 overflow-hidden">
          <button
            onClick={() => setPwOpen(o => !o)}
            className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
          >
            <span className="flex items-center gap-2 font-semibold text-gray-800">
              <FaLock className="text-primary-500" /> {t('changePassword')}
            </span>
            <svg
              className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${pwOpen ? 'rotate-180' : ''}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {pwOpen && (
            <form onSubmit={handleSavePassword} className="px-6 pb-6 space-y-4 border-t border-gray-100 pt-5">
              {/* Current password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('currentPassword')}</label>
                <div className="relative">
                  <input
                    type={showPw.current ? 'text' : 'password'}
                    className="input-field pr-10"
                    value={pwForm.currentPassword}
                    onChange={e => setPwForm(f => ({ ...f, currentPassword: e.target.value }))}
                    required
                  />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPw(s => ({ ...s, current: !s.current }))}>
                    {showPw.current ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* New password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('newPassword')}</label>
                <div className="relative">
                  <input
                    type={showPw.new ? 'text' : 'password'}
                    className="input-field pr-10"
                    value={pwForm.newPassword}
                    onChange={e => setPwForm(f => ({ ...f, newPassword: e.target.value }))}
                    minLength={6}
                    required
                  />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPw(s => ({ ...s, new: !s.new }))}>
                    {showPw.new ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Confirm new password */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('confirmNewPassword')}</label>
                <div className="relative">
                  <input
                    type={showPw.confirm ? 'text' : 'password'}
                    className={`input-field pr-10 ${pwForm.confirmNewPassword && pwForm.confirmNewPassword !== pwForm.newPassword ? 'border-red-300 focus:ring-red-300' : ''}`}
                    value={pwForm.confirmNewPassword}
                    onChange={e => setPwForm(f => ({ ...f, confirmNewPassword: e.target.value }))}
                    minLength={6}
                    required
                  />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPw(s => ({ ...s, confirm: !s.confirm }))}>
                    {showPw.confirm ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {pwForm.confirmNewPassword && pwForm.confirmNewPassword !== pwForm.newPassword && (
                  <p className="text-xs text-red-500 mt-1">{t('passwordMismatch')}</p>
                )}
              </div>

              <button type="submit" disabled={savingPw} className="btn-primary w-full">
                {savingPw ? t('updatingPassword') : t('updatePassword')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
