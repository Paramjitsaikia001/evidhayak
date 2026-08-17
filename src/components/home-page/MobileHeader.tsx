import { useState } from "react";
import { ICONS } from "../../constants/icons";
import { useLanguage } from "../../contexts/LanguageContext";
import { useAuth } from "../../contexts/AuthContext";

import LanguageSelection from '../../features/profile/pages/LanguageSelection';

export default function MobileHeader() {
  const { t, language } = useLanguage();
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
            <ICONS.location style={{ fontSize: 14 }} className="text-brand-bg-secondary" />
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
          <div className="relative w-full z-10 animate-slide-up">
            <LanguageSelection onClose={() => setShowLangModal(false)} />
          </div>
        </div>
      )}
    </>
  );
}
