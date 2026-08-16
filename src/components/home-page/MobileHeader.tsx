import { useState } from "react";
import { ICONS } from "../../constants/icons";
import { useLanguage } from "../../contexts/LanguageContext";
import { useAuth } from "../../contexts/AuthContext";
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

export default function MobileHeader() {
  const { t, language, setLanguage } = useLanguage();
  const { user } = useAuth();
  const [showLangModal, setShowLangModal] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between px-4 py-4 bg-white">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">
            {user?.displayName || (user as any)?.fullName || 'Citizen'}
          </h1>
          <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
            <ICONS.location style={{ fontSize: 14 }} className="text-brand-orange" />
            <span>
              {t('wardLocation').replace('{ward}', user?.wardId || '--')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowLangModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <ICONS.language style={{ fontSize: 16 }} />
            {language === 'as' ? 'অস' : 'EN'}
          </button>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-700 hover:bg-gray-200 transition-colors">
            <ICONS.notification style={{ fontSize: 18 }} />
          </button>
        </div>
      </header>

      {/* Language Selection Bottom Sheet */}
      {showLangModal && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end font-poppins">
          <div 
            className="absolute inset-0 bg-black/40 transition-opacity"
            onClick={() => setShowLangModal(false)}
          ></div>
          <div className="relative w-full bg-white rounded-t-[24px] flex flex-col shadow-[0_-8px_24px_rgba(0,0,0,0.12)]">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="text-[16px] font-bold text-gray-900">
                {language === 'as' ? 'ভাষা বাছনি কৰক' : 'Select Language'}
              </h3>
              <button 
                onClick={() => setShowLangModal(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
              >
                <CloseRoundedIcon style={{ fontSize: 18 }} />
              </button>
            </div>
            
            <div className="p-4 space-y-4 pb-8">
              {/* Assamese Option */}
              <label
                onClick={() => {
                  setLanguage('as');
                  setTimeout(() => setShowLangModal(false), 200);
                }}
                className={`flex items-center p-4 rounded-[1.25rem] border-[1.5px] transition-all cursor-pointer ${
                  language === 'as'
                    ? 'border-[#E08538] bg-[#FFF8F3]'
                    : 'border-gray-200 bg-[#F9F9F9] hover:border-gray-300'
                }`}
              >
                <div className="flex-1 flex flex-col justify-center">
                  <span 
                    className={`font-bold text-lg mb-1 ${language === 'as' ? 'text-[#E08538]' : 'text-gray-900'}`}
                  >
                    অসমীয়া (Assamese)
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    অসমীয়া ভাষাত এপ ব্যৱহাৰ কৰক
                  </span>
                </div>
                {language === 'as' && (
                  <div className="text-[#E08538] ml-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                )}
              </label>

              {/* English Option */}
              <label
                onClick={() => {
                  setLanguage('en');
                  setTimeout(() => setShowLangModal(false), 200);
                }}
                className={`flex items-center p-4 rounded-[1.25rem] border-[1.5px] transition-all cursor-pointer ${
                  language === 'en'
                    ? 'border-[#E08538] bg-[#FFF8F3]'
                    : 'border-gray-200 bg-[#F9F9F9] hover:border-gray-300'
                }`}
              >
                <div className="flex-1 flex flex-col justify-center">
                  <span 
                    className={`font-bold text-lg mb-1 ${language === 'en' ? 'text-[#E08538]' : 'text-gray-900'}`}
                  >
                    {t('englishLanguageTitle') || 'English'}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    {t('englishLanguageSubtitle') || 'Use the app in English'}
                  </span>
                </div>
                {language === 'en' && (
                  <div className="text-[#E08538] ml-2">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                )}
              </label>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
