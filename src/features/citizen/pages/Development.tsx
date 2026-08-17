import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { developmentApi } from '../../../api/developmentApi';
import type { ContentSection } from '../../../api/developmentApi';
import Loader from '../../../components/common/Loader';
import { Business, AccountBalance, Domain } from '@mui/icons-material';

export default function Development() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const [sections, setSections] = useState<ContentSection[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch sections on mount
  useEffect(() => {
    const fetchSections = async () => {
      setIsLoading(true);
      const res = await developmentApi.getSections();
      if (res.success && res.data && res.data.length > 0) {
        setSections(res.data);
      }
      setIsLoading(false);
    };
    fetchSections();
  }, []);

  const getLocalizedLabel = (map?: Record<string, { label: string; description?: string }>, defaultLabel?: string, isDescription = false) => {
    if (!map) return defaultLabel || '';
    if (isDescription) {
      return map[language]?.description || map['en']?.description || defaultLabel || '';
    }
    return map[language]?.label || map['en']?.label || defaultLabel || '';
  };

  const getSectionIcon = (codeOrLabel: string) => {
    const text = codeOrLabel.toLowerCase();
    if (text.includes('road') || text.includes('infra')) return <Business className="text-[#E08538]" style={{ fontSize: 28 }} />;
    if (text.includes('water') || text.includes('supply')) return <AccountBalance className="text-[#E08538]" style={{ fontSize: 28 }} />;
    if (text.includes('education') || text.includes('school')) return <AccountBalance className="text-[#E08538]" style={{ fontSize: 28 }} />;
    return <Domain className="text-[#E08538]" style={{ fontSize: 28 }} />;
  };

  const handleSectionClick = (section: ContentSection) => {
    navigate(`/development/section/${section.id}`, { state: { section } });
  };

  return (
    <div className="min-h-screen bg-white pt-6 pb-20">
      
      {/* Header Section */}
      <section className="px-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {language === 'as' ? 'উন্নয়ন' : 'Development'}
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed pr-4">
          {language === 'as' 
            ? 'উদ্যোগ, প্ৰকল্প আৰু সামূহিক কাৰ্যসূচীসমূহৰ বিষয়ে অৱগত হওক।' 
            : 'Stay updated on initiatives, projects, and community programmes.'}
        </p>
      </section>

      {/* Sections Grid */}
      <div className="px-4">
        {isLoading ? (
          <div className="flex justify-center py-10"><Loader size={32} /></div>
        ) : sections.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {sections.map((section) => {
              const label = getLocalizedLabel(section.translationsMap, section.label);
              const description = getLocalizedLabel(section.translationsMap, section.description, true);
              
              return (
                <motion.div
                  key={section.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSectionClick(section)}
                  className="border border-gray-200 rounded-[20px] p-4 flex flex-col cursor-pointer hover:border-orange-300 transition-colors shadow-sm bg-white"
                >
                  <div className="w-12 h-12 bg-[#FFF4EB] rounded-2xl flex items-center justify-center mb-4">
                    {getSectionIcon(section.code || section.label)}
                  </div>
                  
                  <h3 className="font-bold text-gray-900 text-sm leading-tight mb-2">
                    {label}
                  </h3>
                  
                  <p className="text-gray-500 text-[11px] leading-relaxed line-clamp-2 mb-4 flex-1">
                    {description || 'Explore updates and initiatives in this section.'}
                  </p>
                  
                  <div className="text-[#E08538] font-bold text-xs flex items-center gap-1 mt-auto">
                    {language === 'as' ? 'চাওক' : 'View'} <ICONS.arrowForward style={{ fontSize: 14 }} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-40 text-gray-400">
            <ICONS.esewa style={{ fontSize: 40, opacity: 0.5, marginBottom: 8 }} />
            <span className="font-medium text-sm">
              {language === 'as' ? 'কোনো শিতান পোৱা নগ’ল' : 'No sections found'}
            </span>
          </div>
        )}
      </div>

    </div>
  );
}
