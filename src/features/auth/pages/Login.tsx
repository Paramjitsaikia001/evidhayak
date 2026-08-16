import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import WelcomeImage from "../../../assets/images/welcome_image.png";
import { useLanguage } from '../../../contexts/LanguageContext';
import { authApi } from '../../../api/authApi';
import { useAuth } from '../../../contexts/AuthContext';

export default function Login() {
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [requestId, setRequestId] = useState('');
  const [loading, setLoading] = useState(false);
  const [mobileError, setMobileError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [timer, setTimer] = useState(30);
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { login } = useAuth();

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setMobileError('');
    
    if (mobile.length < 10) {
      setMobileError('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.requestOtp({ mobile: mobile });
      setRequestId(response.requestId);
      setStep('otp');
      setTimer(30);
      setOtp('');
      setOtpError('');
    } catch (err: any) {
      console.error(err);
      if (step === 'otp') {
        setOtpError(err?.response?.data?.message || 'Failed to resend OTP. Please try again.');
      } else {
        setMobileError(err?.response?.data?.message || 'Failed to send OTP. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError('');
    
    if (otp.length !== 6) {
      setOtpError('Please enter a valid 6-digit OTP');
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.verifyOtp({ requestId, otp: otp });
      const { accessToken, onboardingRequired, user } = response;
      login(accessToken);
      
      if (onboardingRequired) {
        navigate('/personal-details'); // Go to Onboarding page
      } else {
        // Role-based routing matching Flutter's _homeForRole
        if (user?.roles?.includes('MLA') || user?.roles?.includes('ADMIN')) {
          navigate('/mla-dashboard');
        } else if (user?.roles?.includes('EXECUTIVE')) {
          navigate('/executive-dashboard');
        } else {
          navigate('/home'); // Citizen home
        }
      }
    } catch (err: any) {
      console.error(err);
      setOtpError(err?.response?.data?.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col bg-[#bb4707] overflow-hidden">
      
      {/* Background Section (Top) */}
       <div className="flex-1 relative w-full h-full flex flex-col items-center pt-4 px-4">
        <div className="absolute inset-0 h-full w-full  flex flex-col">
          <div className="w-full relative h-[60vh] fitting bg-[#fcd39a]"></div>
          <div className="w-full object-contain">
            <img
              src={WelcomeImage}
              alt="Background"
              className=" object-cover object-center"
            />
          </div>

          <div className="w-full h-full fitting bg-[#bb4707]"></div>
        </div>
        {/* Assamese Text Headers */}
        <div className="title z-10 flex items-center flex-col">
          <h1 className="text-3xl font-bold text-brand-bg-secondary mb-2 font-sans">
            {t('eVidhayakName')}
          </h1>
          <div className="flex items-center gap-4 text-[#000] text-sm mb-3">
            <div className="h-px w-12 bg-[#8A4A24]"></div>
            <span className="font-bold tracking-widest">{t('dispur')}</span>
            <div className="h-px w-12 bg-[#8A4A24]"></div>
          </div>

          <p className="text-[#805036] text-xs font-medium">
            {t('loginTagline')}
          </p>
          <div className="h-0.5 w-8 bg-[#E65C00] mx-auto mt-1.5 rounded-full"></div>
        </div>
      </div>

      {/* Bottom Sheet Modal */}
      <div 
        className="bg-white rounded-t-[2.5rem] px-6 pt-4 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] z-30 relative flex flex-col"
      >
        <div>
          {step === 'mobile' ? (
            <div
            key="mobile"
              className="flex-1"
            >
              {/* Icon */}
              <div className="flex justify-center mb-2">
                <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center text-[#E65C00]">
                  <ICONS.users fontSize="large" />
                </div>
              </div>
              
              <h2 className="text-2xl font-semibold text-gray-900 text-center mb-1">
                {t('loginWelcomeTitle')}
              </h2>
              <p className="text-center text-gray-500 text-sm mb-4 px-4 leading-relaxed">
                {t('loginWelcomeSubtitle')}
              </p>

              <form onSubmit={handleSendOtp} className="mb-4">
                <label className="block text-gray-600 font-medium mb-2 text-sm">
                  {t('mobileNumber')}
                </label>
                <div className={`relative flex items-center border ${mobileError ? 'border-red-500' : 'border-gray-300 focus-within:border-[#E68A3D]'} rounded-xl overflow-hidden transition-colors h-14`}>
                  <div className="px-4 text-[#E65C00] font-bold text-base flex items-center h-full">
                    +91
                  </div>
                  <div className="h-6 w-px bg-gray-200"></div>
                  <input 
                    type="tel"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value.replace(/\D/g, '').slice(0, 10));
                      if (mobileError) setMobileError('');
                    }}
                    className="w-full bg-transparent px-4 h-full outline-none text-base text-gray-900 placeholder:text-gray-400 font-medium tracking-wide"
                    placeholder={t('hintMobileDigits')}
                    autoFocus
                  />
                </div>
                {mobileError && (
                  <p className="text-red-500 text-xs font-medium mt-1 mb-3 ml-1">{mobileError}</p>
                )}
                
                <div className={mobileError ? "mt-3" : "mt-6"}>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#E08538] text-white py-4 rounded-xl font-bold text-base hover:bg-[#D57B30] transition-colors shadow-sm mb-4 disabled:opacity-70"
                  >
                    {loading ? 'Sending...' : t('continueAction')}
                  </button>
                </div>

                <div className="flex gap-2 items-start text-gray-500 text-xs px-2">
                  <ICONS.shield fontSize="small" className="text-[#E68A3D] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {t('otpVerifyNotice')}
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div
              key="otp"
              className="flex-1"
            >
              <div className="relative">
                {/* Back Button */}
                <button 
                  type="button" 
                  onClick={() => setStep('mobile')} 
                  className="absolute left-0 top-0 w-11 h-11 bg-orange-50/80 rounded-full flex items-center justify-center text-[#E65C00] hover:bg-orange-100 transition-colors"
                >
                  <ICONS.leftside fontSize="small" />
                </button>
                
                {/* Icon */}
                <div className="flex justify-center mb-6 mt-0">
                  <div className="w-[60px] h-[60px] bg-orange-50/80 rounded-full flex items-center justify-center text-[#E65C00]">
                    <ICONS.otp fontSize="large" strokeWidth={2.5} />
                  </div>
                </div>
              </div>
              
              <h2 className="text-[26px] font-bold text-gray-900 text-left md:text-center mb-2 leading-tight px-1">
                {t('verifyOtp')}
              </h2>
              <p className="text-left md:text-center text-gray-500 text-[15px] mb-8 px-1 leading-relaxed">
                {t('otpSentTo').replace('{mobile}', '+91 ******' + mobile.slice(-4))}
              </p>

              <form onSubmit={handleVerifyOtp} className="mb-4">
                <label className="block text-gray-600 font-bold mb-3 text-[15px] px-1">
                  {t('enterOtp')}
                </label>
                <div className={`relative flex items-center border ${otpError ? 'border-red-500' : 'border-gray-200 focus-within:border-[#E68A3D]'} rounded-2xl overflow-hidden transition-colors h-[64px] bg-white`}>
                  <input 
                    type="text"
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, '').slice(0, 6));
                      if (otpError) setOtpError('');
                    }}
                    className="w-full bg-transparent px-6 h-full outline-none text-4xl text-center tracking-[0.6em] text-gray-900 font-bold placeholder:text-gray-300 placeholder:tracking-[0.6em]"
                    placeholder="••••••"
                    maxLength={6}
                    autoFocus
                  />
                </div>
                {otpError && (
                  <p className="text-red-500 text-xs font-medium mt-1 mb-2 text-center">{otpError}</p>
                )}

                <div className="mt-8">
                  <button 
                    type="submit"
                    disabled={loading || otp.length !== 6}
                    className="w-full bg-[#E08538] text-white py-[18px] rounded-[14px] font-bold text-[17px] hover:bg-[#D57B30] transition-colors shadow-sm mb-6 disabled:opacity-70"
                  >
                    {loading ? 'Verifying...' : t('verifyAndContinue')}
                  </button>
                </div>
                
                {/* Resend OTP UI */}
                <div className="flex justify-center items-center h-6 mb-2">
                  {timer > 0 ? (
                    <p className="text-gray-500 text-[15px] font-medium">
                      {t('resendOtpIn').replace('{seconds}', timer.toString())}
                    </p>
                  ) : (
                    <button 
                      type="button" 
                      onClick={() => handleSendOtp()}
                      disabled={loading}
                      className="text-[#E65C00] font-bold text-[15px] hover:underline"
                    >
                      {t('resendOtp')}
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-2 pt-4 border-t border-gray-100 flex gap-2 items-start justify-center text-[10px] text-gray-500 font-medium">
          <ICONS.lock fontSize="inherit" className="shrink-0 mt-0.5 text-gray-400" />
          <p className="text-center leading-relaxed">
            {t('termsAgreementPrefix')}<a href="#" className="text-[#E65C00] font-bold">{t('termsOfUse')}</a>{t('andConnector')}<a href="#" className="text-[#E65C00] font-bold">{t('privacyPolicy')}</a>
          </p>
        </div>
      </div>
    </div>
  );
}
