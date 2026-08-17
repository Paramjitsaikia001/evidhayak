import { useState, useEffect } from 'react';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { esewaApi } from '../../../api/esewaApi';

import Loader from '../../../components/common/Loader';

export default function Esewa() {
  const [activeTab, setActiveTab] = useState('services');
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const tabs = [
    { id: 'services', label: t('sewTabServices'), icon: ICONS.services },
    { id: 'schemes', label: t('sewTabSchemes'), icon: ICONS.scheme },
    { id: 'kendra', label: t('sewaKendraLabel'), icon: ICONS.sewakandra },
  ];

  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setData([]);
      try {
        if (activeTab === 'services') {
          const res = await esewaApi.getServices(language);
          if (res.success && res.data) setData(res.data);
        } else if (activeTab === 'schemes') {
          const res = await esewaApi.getSchemes(language);
          if (res.success && res.data) setData(res.data);
        } else if (activeTab === 'kendra') {
          const res = await esewaApi.getKendras(language);
          if (res.success && res.data) setData(res.data);
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [activeTab, language]);

  console.log(`ESEWA DATA (${activeTab}):`, data);

  return (
    <div className="min-h-screen bg-white pt-10 px-4 pb-20">
      
      {/* Header Section */}
      <section className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('navESewa')}</h1>
        <p className="text-gray-500 text-sm leading-relaxed pr-4">
          {t('esewaHeaderSubtitle')}
        </p>
      </section>

      {/* Segmented Control / Tabs */}
      <div className="bg-gray-100 p-1 rounded-2xl flex items-center mb-6">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                isActive 
                  ? 'bg-brand-bg-secondary text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <tab.icon style={{ fontSize: 16 }} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Content */}
      <div className="flex flex-col gap-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <Loader size={32} />
          </div>
        ) : data.length === 0 ? (
          <div className="flex items-center justify-center py-20 text-gray-400 font-medium text-sm">
            No items found for this category.
          </div>
        ) : (
          data.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-gray-200 rounded-[20px] p-4 flex flex-col bg-white shadow-sm"
            >
              <div className="flex gap-4 mb-4">
                {/* Icon Box */}
                <div className="w-14 h-14 shrink-0 bg-[#fff4e5] rounded-[14px] flex items-center justify-center text-[#E68A3D]">
                  {activeTab === 'services' && <ICONS.servicesub style={{ fontSize: 22 }} />}
                  {activeTab === 'schemes' && <ICONS.scheme style={{ fontSize: 22 }} />}
                  {activeTab === 'kendra' && <ICONS.sewakandrasub style={{ fontSize: 22 }} />}
                </div>
                
                {/* Content */}
                <div className="flex flex-col flex-1 min-w-0 pt-0.5">
                  <span className="text-[11px] font-bold text-[#E68A3D] leading-none mb-1">
                    {activeTab === 'services' ? 'Service' : activeTab === 'schemes' ? 'Scheme' : 'Sewa Kendra'}
                  </span>
                  <h3 className="font-bold text-gray-900 text-[15px] leading-tight mb-1">
                    {item.title || item.name}
                  </h3>
                  {activeTab !== 'kendra' && item.link && (
                    <p className="text-gray-800 text-[12px] break-all leading-tight mb-2">
                      {item.link}
                    </p>
                  )}
                  {activeTab !== 'kendra' && item.description && (
                    <p className="text-gray-500 text-[12.5px] leading-snug line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  {activeTab === 'kendra' && item.officeAddress && (
                    <div className="flex items-start gap-1.5 mt-1.5 mb-1">
                      <LocationOnOutlinedIcon className="text-gray-400 mt-0.5 shrink-0" style={{ fontSize: 16 }} />
                      <p className="text-gray-500 text-[12.5px] leading-snug">
                        {item.officeAddress}
                      </p>
                    </div>
                  )}
                  {activeTab === 'kendra' && (item.operatingDays || item.officeTimings) && (
                    <div className="flex items-center gap-1.5 mt-1">
                      <AccessTimeOutlinedIcon className="text-gray-400 shrink-0" style={{ fontSize: 15 }} />
                      <p className="text-gray-500 text-[12.5px] leading-snug">
                        {[item.operatingDays, item.officeTimings].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {activeTab !== 'kendra' && item.link && (
                  <button 
                    onClick={() => window.open(item.link, '_blank')}
                    className="flex-1 flex items-center justify-center gap-2 bg-[#E68A3D] hover:bg-[#D57B30] text-white py-2.5 rounded-[12px] font-bold text-[14px] transition-colors"
                  >
                    <ICONS.servicesub style={{ fontSize: 16 }} />
                    {t('visit')}
                  </button>
                )}
                <button 
                  onClick={() => navigate(activeTab === 'kendra' ? `/kendra/${item.id}` : `/service/${item.id}`, { state: { item } })}
                  className="flex-1 flex items-center justify-center py-2.5 rounded-[12px] border border-[#E68A3D] text-[#E68A3D] font-bold text-[14px] hover:bg-orange-50 transition-colors"
                >
                  {activeTab === 'kendra' ? 'View details' : t('seeMore')}
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

    </div>
  );
}
