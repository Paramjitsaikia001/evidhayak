import { ICONS } from "../../constants/icons";
import { useLanguage } from "../../contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const {t} = useLanguage()
  const navigate = useNavigate();
  return (
    <div className="px-4 py-3 bg-white cursor-pointer" onClick={() => navigate('/search')}>
      <div className="relative flex items-center w-full pointer-events-none">
        <div className="absolute left-4 text-gray-400">
          <ICONS.search style={{ fontSize: 18 }} />
        </div>
        <input 
          readOnly
          type="text" 
          placeholder={t('searchAnnouncements')} 
          className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none text-sm text-gray-700 placeholder-gray-400 shadow-sm transition-all"
        />
      </div>
    </div>
  );
}
