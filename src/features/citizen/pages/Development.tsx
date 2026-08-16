import { ICONS } from '../../../constants/icons';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { feedApi } from '../../../api/feedApi';
import type { FeedItem } from '../../../api/feedApi';
import { formatDistanceToNow } from 'date-fns';
import Loader from '../../../components/common/Loader';

export default function Development() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [items, setItems] = useState<FeedItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDevelopmentItems = async () => {
      setIsLoading(true);
      try {
        const response = await feedApi.getFeed({
          type: 'DEVELOPMENT',
          size: 20
        });
        if (response.success) {
          setItems(response.data.content);
        }
      } catch (err) {
        console.error('Failed to load development feed:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDevelopmentItems();
  }, [language]); // Refetch on language change to get localized data

  const handleCardClick = (item: FeedItem) => {
    navigate(`/project/${item.id}`, { state: { item } });
  };

  return (
    <div className="min-h-screen bg-white pt-10 px-4 pb-20">
      
      {/* Header Section */}
      <section className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {language === 'as' ? 'উন্নয়ন' : 'Development'}
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed pr-4">
          {language === 'as' 
            ? 'উদ্যোগ, প্ৰকল্প আৰু সামূহিক কাৰ্যসূচীসমূহৰ বিষয়ে অৱগত হওক।' 
            : 'Stay updated on initiatives, projects, and community programmes.'}
        </p>
      </section>

      {/* Development Feed */}
      <div className="flex flex-col gap-4">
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
                  className="border border-gray-200 p-4 rounded-2xl shadow-sm bg-white flex flex-col gap-2 cursor-pointer hover:border-[#E68A3D] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    {item.sectionName && (
                      <span className="bg-orange-50 text-brand-orange text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                        {item.sectionName}
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium ml-auto">
                      <ICONS.notification style={{ fontSize: 14 }} />
                      <span>{item.createdAt ? formatDistanceToNow(new Date(item.createdAt), { addSuffix: true }) : ''}</span>
                    </div>
                  </div>
                  
                  <h4 className="font-bold text-gray-900 text-base leading-snug">
                    {item.title}
                  </h4>
                  
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed mb-1">
                    {item.body}
                  </p>

                  <button className="text-brand-bg-secondary font-bold text-sm flex items-center gap-1 mt-2 self-end">
                    {language === 'as' ? 'চাওক' : 'View'} <ICONS.arrowForward style={{ fontSize: 16 }}  />
                  </button>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center h-40 text-gray-400 font-medium text-center"
              >
                {language === 'as' ? 'কোনো তথ্য পোৱা নগ’ল' : 'No development updates found'}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

    </div>
  );
}
