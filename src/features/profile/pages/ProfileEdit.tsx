import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useAuth } from '../../../contexts/AuthContext';
import { authApi } from '../../../api/authApi';
import PageTransition from '../../../utils/pageTransition';

const WARD_OPTIONS = [
  '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15',
];

export default function ProfileEdit() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  
  const [formData, setFormData] = useState({
    fullName: user?.displayName || (user as any)?.fullName || '',
    address: user?.address || '',
    epicNumber: user?.epicNumber || '',
    wardId: user?.wardId || '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!formData.fullName.trim()) {
      setError('Name is required');
      return;
    }
    if (!formData.wardId) {
      setError('Ward is required');
      return;
    }

    setLoading(true);
    try {
      await authApi.updateOwnProfile({
        displayName: formData.fullName,
        address: formData.address,
        wardId: formData.wardId,
        epicNumber: formData.epicNumber,
      });
      await refreshUser();
      navigate(-1);
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition>
    <div className="min-h-screen bg-white pb-20">
      
      {/* Header bar */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-4 py-4 flex items-center justify-center border-b border-gray-100">
        <button 
          onClick={() => navigate(-1)} 
          className="absolute left-4 w-10 h-10 flex items-center justify-center text-gray-800"
        >
          <ICONS.leftside />
        </button>
        <h1 className="text-[17px] font-bold text-gray-900">
          {t('personalInformation')}
        </h1>
      </div>

      <div className="px-5 pt-6">
        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* PERSONAL INFORMATION SECTION */}
          <div>
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">
              {t('personalInformation')}
            </h2>
            
            <div className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-gray-700 font-bold text-[13px] mb-2">
                  {t('fullName')}
                </label>
                <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50">
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-transparent px-4 py-3.5 outline-none text-[15px] text-gray-900 placeholder:text-gray-400"
                    placeholder={t('hintFullName')}
                  />
                </div>
              </div>

              {/* Mobile Number (Disabled) */}
              <div>
                <label className="block text-gray-700 font-bold text-[13px] mb-2">
                  {language === 'as' ? 'মোবাইল নম্বৰ' : 'Mobile Number'}
                </label>
                <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-100">
                  <input
                    type="text"
                    value={user?.phone || user?.mobile || ''}
                    disabled
                    className="w-full bg-transparent px-4 py-3.5 outline-none text-[15px] text-gray-500"
                  />
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5 px-1 leading-snug">
                  {t('phoneUsedForOtp')}
                </p>
              </div>

              {/* Address */}
              <div>
                <label className="block text-gray-700 font-bold text-[13px] mb-2">
                  {t('addressOptional')}
                </label>
                <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50">
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full bg-transparent px-4 py-3.5 outline-none text-[15px] text-gray-900 placeholder:text-gray-400 resize-none"
                    placeholder={t('addressOptional')}
                  />
                </div>
              </div>

              {/* EPIC Number */}
              <div>
                <label className="block text-gray-700 font-bold text-[13px] mb-2">
                  {t('epicNumberOptional')}
                </label>
                <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50">
                  <input
                    type="text"
                    name="epicNumber"
                    value={formData.epicNumber}
                    onChange={handleChange}
                    className="w-full bg-transparent px-4 py-3.5 outline-none text-[15px] text-gray-900 placeholder:text-gray-400 uppercase"
                    placeholder={t('epicNumberOptional')}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* WARD INFORMATION SECTION */}
          <div className="pt-2">
            <h2 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">
              {t('wardInformation')}
            </h2>
            
            <div>
              <label className="block text-gray-700 font-bold text-[13px] mb-2">
                {t('wardNumber')}
              </label>
              <div className="border border-gray-200 rounded-xl overflow-hidden bg-gray-50/50 relative">
                <select
                  name="wardId"
                  value={formData.wardId}
                  onChange={handleChange}
                  className="w-full bg-transparent px-4 py-3.5 outline-none text-[15px] text-gray-900 appearance-none"
                >
                  <option value="" disabled>{t('selectWard')}</option>
                  {WARD_OPTIONS.map(ward => (
                    <option key={ward} value={ward}>
                      {ward}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E08538] text-white py-4 rounded-xl font-bold text-[16px] shadow-sm active:scale-[0.98] transition-transform disabled:opacity-70"
            >
              {loading ? 'Saving...' : t('saveChanges')}
            </button>
          </div>
        </form>
      </div>
    </div>
    </PageTransition>
  );
}
