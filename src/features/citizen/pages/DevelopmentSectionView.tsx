import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { developmentApi } from '../../../api/developmentApi';
import type { ContentSection, DevelopmentContentItem, DevelopmentProject } from '../../../api/developmentApi';
import Loader from '../../../components/common/Loader';
import PageTransition from '../../../utils/pageTransition';

type UnifiedContent = (DevelopmentContentItem | DevelopmentProject) & { type: 'item' | 'project' };

export default function DevelopmentSectionView() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const { sectionId } = useParams();
  const location = useLocation();
  
  const section = location.state?.section as ContentSection | undefined;

  const [items, setItems] = useState<UnifiedContent[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch items based on the section ID
  useEffect(() => {
    if (!sectionId) return;
    
    const fetchContent = async () => {
      setIsLoading(true);
      try {
        let combined: UnifiedContent[] = [];
        
        if (section?.usesCmsItems === false || section?.contentSource === 'projects') {
          // Fetch Projects
          const projectsRes = await developmentApi.getProjects({ sectionId });
          if (projectsRes.success && projectsRes.data) {
            combined = [...combined, ...projectsRes.data.map(p => ({ ...p, type: 'project' as const }))];
          }
        } else {
          // Fetch CMS Items
          const itemsRes = await developmentApi.getItems({ sectionId });
          if (itemsRes.success && itemsRes.data) {
            combined = [...combined, ...itemsRes.data.map(i => ({ ...i, type: 'item' as const }))];
          }
        }
        
        setItems(combined);
      } catch (err) {
        console.error(err);
        setItems([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchContent();
  }, [sectionId, section]);

  const handleCardClick = (item: UnifiedContent) => {
    if (item.type === 'project') {
      navigate(`/project/${item.id}`, { state: { item } });
    } else {
      navigate(`/development/item/${item.id}`, { state: { item } });
    }
  };

  const getLocalizedLabel = (map?: Record<string, { label: string }>, defaultLabel?: string) => {
    if (!map) return defaultLabel || '';
    return map[language]?.label || map['en']?.label || defaultLabel || '';
  };

  const getLocalizedContent = (item: UnifiedContent, field: 'title' | 'body' | 'summary' | 'description') => {
    if (item.translationsMap && item.translationsMap[language]) {
       return item.translationsMap[language][field] || item[field as keyof UnifiedContent];
    }
    return item[field as keyof UnifiedContent];
  };

  const displayTitle = section ? getLocalizedLabel(section.translationsMap, section.label) : 'Development';

  return (
    <PageTransition>
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      
      {/* Top Header */}
      <div className=" px-4 py-4 sticky top-0 z-10 flex items-center">
        <button onClick={() => navigate(-1)} className="mr-3 p-1 text-gray-800">
          <ICONS.leftside />
        </button>
        <h1 className="text-[17px] text-center font-bold text-gray-900 flex-1">{displayTitle}</h1>
      </div>

      {/* Development Feed */}
      <div className="flex flex-col gap-4 px-4 pt-6">
        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <Loader size={32} />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {items.length > 0 ? (
              items.map((item) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onClick={() => handleCardClick(item)}
                  className="border border-gray-200 rounded-[20px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] bg-white overflow-hidden cursor-pointer hover:border-orange-300 transition-colors flex flex-col"
                >
                  {item.coverImageUrl && (
                    <div className="w-full h-36 bg-gray-100">
                      <img src={item.coverImageUrl} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-4 flex flex-col gap-1">
                    <div className="flex items-center justify-between mb-1">
                       {item.type === 'project' && (item as DevelopmentProject).status && (
                         <span className="bg-orange-50 text-brand-orange text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                           {(item as DevelopmentProject).status}
                         </span>
                       )}
                    </div>
                    
                    <h4 className="font-bold text-gray-900 text-[15px] leading-snug">
                      {getLocalizedContent(item, 'title')}
                    </h4>
                    
                    <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed mt-1 mb-1">
                       {getLocalizedContent(item, item.type === 'project' ? 'description' : 'summary') || getLocalizedContent(item, item.type === 'project' ? 'description' : 'body')}
                    </p>

                    <button className="text-[#E08538] font-bold text-[13px] flex items-center gap-1 mt-2 self-start">
                      {language === 'as' ? 'অধিক পঢ়ক' : 'See more'}
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-40 text-gray-400"
              >
                 <ICONS.content style={{ fontSize: 40, opacity: 0.5, marginBottom: 8 }} />
                 <span className="font-medium text-sm">
                   {language === 'as' ? 'কোনো বিষয়বস্তু উপলব্ধ নহয়' : 'No content available'}
                 </span>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

    </div>
    </PageTransition>
  );
}
