import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../../contexts/LanguageContext';

export default function LanguageSelection({ onClose }: { onClose?: () => void }) {
  const navigate = useNavigate();
  const { language, setLanguage, t } = useLanguage();

  const handleLanguageSelect = (lang: 'as' | 'en') => {
    setLanguage(lang);
  };

  const handleContinue = () => {
    if (onClose) {
      onClose();
    } else {
      navigate('/intro');
    }
  };

  return (
    <div className="bg-white rounded-t-[2.5rem] px-6 pt-4 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] z-30 sticky bottom-0 flex flex-col mt-auto w-full">
      {/* Drag Handle */}
      <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>

      {/* Header */}
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-1">
          {language === 'as' ? 'ভাষা বাছনি কৰক' : 'Choose Language'}
        </h2>
        <h3 className="text-lg font-bold text-gray-900">
          {language === 'as' ? 'অনুগ্ৰহ কৰি ভাষা বাছনি কৰক' : 'Please select a language'}
        </h3>
      </div>

      <div className="flex flex-col gap-4 mb-8">
        {/* Assamese Option */}
        <label
          onClick={() => handleLanguageSelect('as')}
          className={`flex items-center p-4 rounded-[1.25rem] border-[1.5px] transition-all cursor-pointer ${
            language === 'as'
              ? 'border-[#E08538] bg-[#FFF8F3]'
              : 'border-gray-200 bg-[#F9F9F9] hover:border-gray-300'
          }`}
        >
          <input
            type="radio"
            name="language"
            value="as"
            checked={language === 'as'}
            onChange={() => {}}
            className="hidden"
          />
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
          onClick={() => handleLanguageSelect('en')}
          className={`flex items-center p-4 rounded-[1.25rem] border-[1.5px] transition-all cursor-pointer ${
            language === 'en'
              ? 'border-[#E08538] bg-[#FFF8F3]'
              : 'border-gray-200 bg-[#F9F9F9] hover:border-gray-300'
          }`}
        >
          <input
            type="radio"
            name="language"
            value="en"
            checked={language === 'en'}
            onChange={() => {}}
            className="hidden"
          />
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

      <button
        onClick={handleContinue}
        className="w-full bg-[#E08538] text-white py-4 rounded-2xl font-bold text-lg hover:bg-[#D57B30] transition-colors shadow-sm"
      >
        {onClose 
          ? (language === 'as' ? 'সংৰক্ষণ কৰক / Save' : 'Save / সংৰক্ষণ কৰক')
          : (language === 'as' ? 'অব্যাহত ৰাখক / Continue' : 'Continue / অব্যাহত ৰাখক')
        }
      </button>
    </div>
  );
}
