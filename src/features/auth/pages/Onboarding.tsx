import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../contexts/LanguageContext';
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import ImageRoundedIcon from '@mui/icons-material/ImageRounded';
import MapRoundedIcon from '@mui/icons-material/MapRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import CircularProgress from '@mui/material/CircularProgress';
import { authApi } from '../../../api/authApi';
import { useAuth } from '../../../contexts/AuthContext';
import { useToast } from '../../../contexts/ToastContext';
import AlertDialog from '../../../components/common/AlertDialog';

const MOCK_WARDS = [
  { id: '1', name: 'Ward 1' },
  { id: '2', name: 'Ward 2' },
  { id: '3', name: 'Ward 3' },
];

export default function PersonalDetails() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { refreshUser } = useAuth();
  
  const [fullName, setFullName] = useState('');
  const [epicNumber, setEpicNumber] = useState('');
  const [wardNumber, setWardNumber] = useState('');
  const [isDeclared, setIsDeclared] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [gpsLat, setGpsLat] = useState<number | null>(null);
  const [gpsLng, setGpsLng] = useState<number | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [voterImage, setVoterImage] = useState<string | null>(null);
  
  const { showToast } = useToast();
  const [alertConfig, setAlertConfig] = useState<{isOpen: boolean, title: string, message: string}>({
    isOpen: false,
    title: '',
    message: ''
  });

  useEffect(() => {
    // Initial GPS mock
    detectLocation();
  }, []);

  const detectLocation = () => {
    setIsDetectingLocation(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      setIsDetectingLocation(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGpsLat(position.coords.latitude);
        setGpsLng(position.coords.longitude);
        setIsDetectingLocation(false);
      },
      (error) => {
        console.warn("Geolocation failed or denied, using fallback location", error);
        // Fallback to Dispur, Assam coordinates if the user denies permission
        setGpsLat(26.1445);
        setGpsLng(91.7362);
        setLocationError("Using approximate location (Location access denied)");
        setIsDetectingLocation(false);
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const handleSignOut = () => {
    navigate('/login');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      // NOTE: In a real environment, you'd upload 'file' to a server and save the URL.
      // For now, we create a local blob URL to preview it.
      setVoterImage(imageUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDeclared) {
      showToast("Please accept the declaration");
      return;
    }
    if (!gpsLat || !gpsLng) {
      showToast("Location is required");
      return;
    }
    if (fullName && epicNumber) {
      try {
        await authApi.submitOnboarding({
          fullName,
          epicNumber,
          declarationAccepted: isDeclared,
          gpsLat,
          gpsLng,
          wardId: wardNumber || undefined,
          voterIdDocUrl: voterImage || undefined,
        });
        await refreshUser();
        navigate('/home');
      } catch (err) {
        console.error("Failed to onboard", err);
        setAlertConfig({
          isOpen: true,
          title: "Submission Failed",
          message: "Failed to submit onboarding details. Please try again."
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans pb-10">
      <AlertDialog 
        isOpen={alertConfig.isOpen}
        title={alertConfig.title}
        message={alertConfig.message}
        onClose={() => setAlertConfig(prev => ({ ...prev, isOpen: false }))}
      />
      {/* Header - Matches SliverAppBar */}
      <div className="bg-[#E8630A] text-white px-4 py-3.5 flex justify-between items-center sticky top-0 z-10">
        <h1 className="text-[17px] font-semibold tracking-[-0.2px]">
          {t('citizenOnboarding')}
        </h1>
        <button 
          type="button"
          onClick={handleSignOut}
          className="text-[14px] font-medium hover:opacity-80 px-2"
        >
          {t('navLogout') || 'Logout'}
        </button>
      </div>

      <div className="flex-1">
        <form onSubmit={handleSubmit} className="px-5 pt-6 pb-10">
          
          <p className="text-[14px] text-gray-500 leading-relaxed mb-7">
            {t('onboardingSubtitle')}
          </p>

          {/* ── Personal details card ────────────────────────────── */}
          <div className="mb-5">
            <div className="flex items-center mb-3.5">
              <BadgeOutlinedIcon style={{ fontSize: 18 }} className="text-[#E8630A]" />
              <h2 className="text-[15px] font-bold text-[#1A1A1A] ml-2 tracking-[-0.1px]">
                {t('personalDetails')}
              </h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[13px] font-semibold text-[#4A4A4A] mb-1.5">
                  {t('fullName')} <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t('hintFullName')}
                  className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-[15px] text-[#1A1A1A] outline-none focus:bg-white focus:border-[#E8630A] focus:ring-1 focus:ring-[#E8630A] transition-all placeholder:text-gray-400"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold text-[#4A4A4A] mb-1.5">
                  {t('epicNumber')} <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={10}
                  value={epicNumber}
                  onChange={(e) => setEpicNumber(e.target.value.toUpperCase())}
                  placeholder={t('hintEpicNumber')}
                  className="w-full h-12 bg-gray-50 border border-gray-200 rounded-xl px-4 text-[15px] text-[#1A1A1A] outline-none focus:bg-white focus:border-[#E8630A] focus:ring-1 focus:ring-[#E8630A] transition-all placeholder:text-gray-400 uppercase"
                />
              </div>
            </div>
          </div>

          <hr className="border-gray-200 my-5" />

          {/* ── Voter ID ─────────────────────────────────────────── */}
          <div className="mb-5">
            <div className="flex items-center mb-3.5">
              <CreditCardOutlinedIcon style={{ fontSize: 18 }} className="text-[#E8630A]" />
              <h2 className="text-[15px] font-bold text-[#1A1A1A] ml-2 tracking-[-0.1px]">
                {t('voterIdDocument')}
              </h2>
            </div>

            <input 
              type="file" 
              accept="image/*" 
              capture="environment" 
              id="voter-id-upload" 
              className="hidden" 
              onChange={handleFileChange}
            />

            {voterImage ? (
              // Selected State
              <div className="relative rounded-2xl overflow-hidden h-44 bg-gray-100 border border-gray-200 group">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 bg-gray-200">
                  <img src={voterImage} alt="Voter ID" className="w-full h-full object-cover" />
                </div>
                
                {/* Gradient Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/65 to-transparent flex items-center justify-between">
                  <div className="flex items-center">
                    <ImageRoundedIcon className="text-white" style={{ fontSize: 16 }} />
                    <span className="text-white text-[13px] font-medium ml-1.5 truncate max-w-[150px]">
                      Voter ID Document
                    </span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => setVoterImage(null)}
                    className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                  >
                    <CloseRoundedIcon className="text-white" style={{ fontSize: 16 }} />
                  </button>
                </div>
              </div>
            ) : (
              // Empty State
              <label 
                htmlFor="voter-id-upload"
                className="w-full h-[88px] rounded-2xl border-[1.5px] border-dashed border-[#E8630A]/50 bg-[#E8630A]/[0.04] flex items-center justify-center cursor-pointer active:bg-[#E8630A]/10 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-[#E8630A]/10 flex items-center justify-center mr-3">
                  <ImageRoundedIcon className="text-[#E8630A]" style={{ fontSize: 20 }} />
                </div>
                <span className="text-[14px] font-semibold text-[#E8630A]">
                  {t('tapUploadVoterId') || 'Tap to upload Voter ID'}
                </span>
              </label>
            )}
          </div>

          <hr className="border-gray-200 my-5" />

          {/* ── Location ─────────────────────────────────────────── */}
          <div className="mb-5">
            <div className="flex items-center mb-3.5">
              <LocationOnOutlinedIcon style={{ fontSize: 18 }} className="text-[#E8630A]" />
              <h2 className="text-[15px] font-bold text-[#1A1A1A] ml-2 tracking-[-0.1px]">
                {t('locationAddress') || 'Location'}
              </h2>
            </div>

            {/* GPS Banner */}
            {(!gpsLat || isDetectingLocation) && (
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-3.5 flex items-center mb-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center mr-3 shrink-0">
                  <MapRoundedIcon className="text-blue-500" style={{ fontSize: 20 }} />
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-semibold text-blue-900 leading-tight">
                    {isDetectingLocation ? 'Detecting Location...' : (locationError || 'Capture GPS Location')}
                  </p>
                  {locationError && (
                    <p className="text-[11px] text-blue-700 mt-0.5 leading-tight">{locationError}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={detectLocation}
                  disabled={isDetectingLocation}
                  className="bg-blue-600 text-white text-[12px] font-bold px-3 py-1.5 rounded-lg ml-2 active:scale-95 transition-transform"
                >
                  {isDetectingLocation ? <CircularProgress size={14} color="inherit" /> : 'RETRY'}
                </button>
              </div>
            )}

            <div>
              <label className="block text-[13px] font-semibold text-[#4A4A4A] mb-1.5">
                {t('wardNumber')}
              </label>
              <div className="relative">
                <select
                  disabled={isDetectingLocation}
                  value={wardNumber}
                  onChange={(e) => setWardNumber(e.target.value)}
                  className={`w-full h-12 border rounded-xl px-4 text-[15px] outline-none appearance-none transition-all ${
                    isDetectingLocation 
                      ? 'bg-gray-50 border-gray-200 text-gray-400' 
                      : 'bg-white border-gray-200 text-[#1A1A1A] focus:border-[#E8630A] focus:ring-1 focus:ring-[#E8630A]'
                  }`}
                >
                  <option value="" disabled>{t('wardNumber')}</option>
                  {MOCK_WARDS.map(w => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <KeyboardArrowDownRoundedIcon 
                    className={isDetectingLocation ? 'text-gray-300' : 'text-gray-500'} 
                    style={{ fontSize: 24 }} 
                  />
                </div>
              </div>
            </div>
          </div>

          <hr className="border-gray-200 my-5" />

          {/* ── Declaration ──────────────────────────────────────── */}
          <div className="flex items-start mb-7">
            <div className="flex items-center h-5 mt-0.5">
              <input
                id="declaration"
                type="checkbox"
                checked={isDeclared}
                onChange={(e) => setIsDeclared(e.target.checked)}
                className="w-[18px] h-[18px] border-2 border-gray-300 rounded text-[#E8630A] focus:ring-[#E8630A] cursor-pointer accent-[#E8630A]"
              />
            </div>
            <label htmlFor="declaration" className="ml-3 text-[13px] text-gray-600 leading-[1.4] cursor-pointer font-medium">
              {t('onboardingDeclaration')}
            </label>
          </div>

          {/* ── Submit ───────────────────────────────────────────── */}
          <button
            type="submit"
            disabled={!isDeclared || !fullName || !epicNumber}
            className={`w-full h-12 rounded-xl text-white font-bold text-[16px] transition-all flex items-center justify-center ${
              (isDeclared && fullName && epicNumber)
                ? 'bg-[#E8630A] hover:bg-[#D35400] shadow-[0_4px_12px_rgba(232,99,10,0.25)] active:scale-[0.98]'
                : 'bg-[#E8630A]/50 cursor-not-allowed'
            }`}
          >
            {t('completeOnboarding')}
          </button>
        </form>
      </div>
    </div>
  );
}
