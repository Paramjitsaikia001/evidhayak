import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';

interface SearchCategory {
  id: string;
  label: Record<string, string>;
  query: string;
  subtitle: Record<string, string>;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

const fallbackCategories: SearchCategory[] = [
  {
    id: 'notice',
    label: { en: 'Notices & Updates', as: 'জাননী আৰু আপডেট' },
    query: 'notice',
    subtitle: { en: 'Browse official announcements', as: 'চৰকাৰী জাননীসমূহ চাওক' },
    icon: CampaignOutlinedIcon,
    color: '#FF6B35',
    bgColor: '#FFF0EA',
  },
  {
    id: 'development',
    label: { en: 'Development Projects', as: 'উন্নয়নমূলক প্ৰকল্প' },
    query: 'development',
    subtitle: { en: 'Track infrastructure progress', as: 'আন্তঃগাঁথনিৰ অগ্ৰগতি চাওক' },
    icon: TrendingUpOutlinedIcon,
    color: '#6C63FF',
    bgColor: '#F0EFFF',
  },
  {
    id: 'scheme',
    label: { en: 'Govt. Schemes', as: 'চৰকাৰী আঁচনি' },
    query: 'scheme',
    subtitle: { en: 'Find schemes you are eligible for', as: 'যোগ্য আঁচনিসমূহ বিচাৰক' },
    icon: AccountBalanceOutlinedIcon,
    color: '#00B894',
    bgColor: '#E6F8F4',
  },
  {
    id: 'emergency',
    label: { en: 'Emergency Alerts', as: 'জৰুৰী সতৰ্কবাণী' },
    query: 'emergency',
    subtitle: { en: 'Important safety information', as: 'গুৰুত্বপূৰ্ণ সুৰক্ষা তথ্য' },
    icon: WarningAmberOutlinedIcon,
    color: '#E74C3C',
    bgColor: '#FDEDEC',
  },
  {
    id: 'contact',
    label: { en: 'Directory & Contacts', as: 'যোগাযোগৰ তথ্য' },
    query: 'contact',
    subtitle: { en: 'Important phone numbers', as: 'প্ৰয়োজনীয় ফোন নম্বৰসমূহ' },
    icon: CallOutlinedIcon,
    color: '#0984E3',
    bgColor: '#E6F3FC',
  },
];

export default function Search() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  const clearQuery = () => {
    setQuery('');
    setDebouncedQuery('');
    inputRef.current?.focus();
  };

  const handleCategoryTap = (catQuery: string) => {
    setQuery(catQuery);
    setDebouncedQuery(catQuery);
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-poppins">
      <div className="bg-white px-4 pt-4 pb-4 shadow-sm z-10">
        <div className="flex items-center mb-3">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ICONS.leftside className="text-xl" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 ml-1">
            {language === 'as' ? 'অনুসন্ধান' : 'Search'}
          </h1>
        </div>

        <div className="relative flex items-center bg-white border border-gray-200 rounded-xl shadow-sm h-12 focus-within:ring-2 focus-within:ring-orange-100 focus-within:border-orange-400 transition-all">
          <ICONS.search className="text-gray-400 ml-3 mr-2" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={language === 'as' ? 'ইয়াত বিচাৰক...' : 'Search here...'}
            className="flex-1 h-full bg-transparent border-none focus:outline-none text-gray-800 text-[15px] font-medium"
          />
          <AnimatePresence>
            {query.length > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={clearQuery}
                className="p-2 mr-1 text-gray-400 hover:text-gray-600 rounded-full"
              >
                <CancelRoundedIcon fontSize="small" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {debouncedQuery === '' ? (
          <div className="px-4 pt-5 pb-8">
            <h2 className="text-[13px] font-semibold text-gray-500 uppercase tracking-wider mb-3 ml-1">
              {language === 'as' ? 'শ্ৰেণী অনুসৰি বিচাৰক' : 'BROWSE BY CATEGORY'}
            </h2>
            
            <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] overflow-hidden">
              {fallbackCategories.map((category, index) => (
                <React.Fragment key={category.id}>
                  <button 
                    onClick={() => handleCategoryTap(category.query)}
                    className="w-full flex items-center px-4 py-3.5 hover:bg-gray-50 active:bg-gray-100 transition-colors text-left"
                  >
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: category.bgColor, color: category.color }}
                    >
                      <category.icon fontSize="small" />
                    </div>
                    <div className="ml-3.5 flex-1">
                      <h3 className="text-[15px] font-semibold text-gray-900">
                        {category.label[language] || category.label.en}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                        {category.subtitle[language] || category.subtitle.en}
                      </p>
                    </div>
                    <ChevronRightRoundedIcon className="text-gray-300 ml-2" />
                  </button>
                  {index < fallbackCategories.length - 1 && (
                    <div className="h-[1px] bg-gray-100 ml-[68px]" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        ) : (
          <div className="px-4 py-16 flex flex-col items-center justify-center text-center h-full">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <ICONS.search className="text-gray-300 text-3xl" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {language === 'as' ? 'ফলাফল পোৱা নগল' : 'No results found'}
            </h3>
            <p className="text-[14px] text-gray-500 max-w-[260px] leading-relaxed mb-6">
              {language === 'as' 
                ? `"${query}" ৰ কোনো ফলাফল পোৱা নগল। বেলেগ শব্দ চেষ্টা কৰক।` 
                : `Nothing matched "${query}". Try a different keyword or browse categories below.`}
            </p>
            <button
              onClick={clearQuery}
              className="px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
            >
              {language === 'as' ? 'অনুসন্ধান মচি পেলাওক' : 'Clear search'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
