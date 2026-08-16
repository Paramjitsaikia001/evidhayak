import { useState } from 'react';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { motion } from 'framer-motion';

export default function Esewa() {
  const [activeTab, setActiveTab] = useState('services');
  const { t } = useLanguage();

  const tabs = [
    { id: 'services', label: t('sewTabServices'), icon: ICONS.services },
    { id: 'schemes', label: t('sewTabSchemes'), icon: ICONS.scheme },
    { id: 'kendra', label: t('sewaKendraLabel'), icon: ICONS.sewakandra },
  ];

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

      {/* Service Card */}
      {activeTab === 'services' && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border border-gray-200 rounded-3xl p-4 flex flex-col bg-white shadow-sm"
        >
          <div className="flex gap-4 mb-4">
            {/* Icon Box */}
            <div className="w-14 h-14 shrink-0 bg-orange-50 rounded-2xl flex items-center justify-center text-brand-bg-secondary">
              <ICONS.servicesub style={{ fontSize: 24 }}  />
            </div>
            
            {/* Content */}
            <div className="flex flex-col">
              <h3 className="font-bold text-gray-900 text-base leading-tight mb-1">
                Apply for Income Certificate
              </h3>
              <p className="text-gray-600 text-[11px] font-medium truncate w-56 md:w-full mb-2">
                https://sewasetu.assam.gov.in/site/service-apply/income-certificate
              </p>
              <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                Apply online for an Income Certificate required for scholarships, fee concessions, and availin...
              </p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-2">
            <button className="flex-1 flex items-center justify-center gap-2 bg-[#E68A3D] hover:bg-[#D57B30] text-white py-3 rounded-xl font-bold text-sm transition-colors">
              <ICONS.servicesub style={{ fontSize: 16 }} />
              {t('visit')}
            </button>
            <button className="flex-1 flex items-center justify-center py-2.5 rounded-xl border border-[#E68A3D] text-[#E68A3D] font-bold text-sm hover:bg-orange-50 transition-colors">
              {t('seeMore')}
            </button>
          </div>
        </motion.div>
      )}

      {/* Placeholders for other tabs */}
      {activeTab !== 'services' && (
        <div className="flex items-center justify-center py-20 text-gray-400 font-medium">
          No items found for this category.
        </div>
      )}

    </div>
  );
}
