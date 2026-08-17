import { ICONS } from "../../constants/icons";
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { feedApi } from '../../api/feedApi';
import type { FeedItem, FeedCategory } from '../../api/feedApi';
import { formatDistanceToNow } from 'date-fns';
import { useNavigate } from 'react-router-dom';
import Loader from '../common/Loader';

export default function LatestUpdates() {
  const [categories, setCategories] = useState<FeedCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState<FeedCategory | null>(null);
  const { t, language } = useLanguage();
  const [updates, setUpdates] = useState<FeedItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch categories
  useEffect(() => {
    feedApi.getCategories(language).then(res => {
      if (res.success && res.data) {
        setCategories(res.data);
      }
    });
  }, [language]);

  // Fetch feed items
  useEffect(() => {
    const loadFeed = async () => {
      setIsLoading(true);
      try {
        const params: any = { size: 10 };
        if (activeCategory) {
          if (activeCategory.type === 'section') {
            params.sectionId = activeCategory.id;
          } else {
            params.categoryId = activeCategory.id;
          }
        }
        
        const response = await feedApi.getFeed(params);
        if (response.success) {
          setUpdates(response.data.content);
        }
      } catch (err) {
        console.error('Failed to load feed:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadFeed();
  }, [language, activeCategory]);

  // We no longer need client-side filtering since the API handles it
  const filteredUpdates = updates;

  const handleCardClick = (update: FeedItem) => {
    const routeType = update.payload?.type?.toLowerCase() || 'notice';
    // Fallback to notice if type is unknown, but map 'development' to 'project' or 'notice' based on app routing
    let basePath = '/notice';
    if (routeType === 'development') basePath = '/project';
    if (routeType === 'sewa' || routeType === 'service') basePath = '/service';

    navigate(`${basePath}/${update.id}`, { state: { item: update } });
  };

  return (
    <>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <div className="px-4 py-4 bg-white pb-24">
        <h3 className="text-lg font-bold text-gray-900 mb-4">{t('latestUpdates')}</h3>

        {/* Filter Chips */}
        <div
          className="flex gap-2 overflow-x-auto pb-4 hide-scrollbar snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <button
            onClick={() => setActiveCategory(null)}
            className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium snap-start shrink-0 transition-colors border ${
              activeCategory === null
                ? 'bg-brand-bg-secondary text-white border-brand-bg-secondary'
                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {t('tabAll') || 'All'}
          </button>
          {categories.map((cat) => {
            const isActive = activeCategory?.id === cat.id;
            // You can also add color logic here if provided by the category or hardcode based on section
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(isActive ? null : cat)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium snap-start shrink-0 transition-colors border ${
                  isActive 
                    ? 'bg-brand-bg-secondary text-white border-brand-bg-secondary'
                    : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

      {/* Update Cards or Empty State */}
      <div className="flex flex-col gap-4 mt-2 min-h-[300px]">
        {isLoading ? (
          <div className="flex items-center justify-center h-40">
            <Loader size={32} />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {filteredUpdates.length > 0 ? (
              filteredUpdates.map((update) => (
                <motion.div 
                  key={update.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onClick={() => handleCardClick(update)}
                  className="border border-gray-200 p-4 rounded-2xl shadow-sm bg-white flex flex-col gap-2 cursor-pointer hover:border-[#E68A3D] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    {update.payload?.type === 'service' && (
                      <span className="bg-[#E6F4EA] text-[#137333] text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                        {t('service').toUpperCase()}
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 text-gray-400 text-xs font-medium">
                      <ICONS.notification style={{ fontSize: 14 }} />
                      <span>{update.createdAt ? formatDistanceToNow(new Date(update.createdAt), { addSuffix: true }) : ''}</span>
                    </div>
                  </div>
                  
                  <h4 className="font-bold text-gray-900 text-base leading-snug">
                    {update.title}
                  </h4>
                  
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed mb-1">
                    {update.body}
                  </p>

                  <button className="text-brand-bg-secondary font-bold text-sm flex items-center gap-1 mt-2 self-end">
                    {t('readMore')} <ICONS.arrowForward style={{ fontSize: 16 }}  />
                  </button>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center h-40 text-gray-400 font-medium text-sm"
              >
                {t('noUpdatesFound') || 'No updates found'}
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
    </>
  );
}
