import MobileHeader from '../../../components/home-page/MobileHeader';
import AnnouncementBar from '../../../components/home-page/AnnouncementBar';
import SearchBar from '../../../components/home-page/SearchBar';
import HeroCarousel from '../../../components/home-page/HeroCarousel';
import MobileQuickActions from '../../../components/home-page/MobileQuickActions';
import LatestUpdates from '../../../components/home-page/LatestUpdates';
import { useState, useEffect } from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import { homeApi } from '../../../api/homeApi';
import type { HomeFeed } from '../../../api/homeApi';

export default function Dashboard() {
  const { language } = useLanguage();
  const [feed, setFeed] = useState<HomeFeed | null>(null);

  useEffect(() => {
    const loadHome = async () => {
      const res = await homeApi.getHomeFeed(language);
      if (res.success && res.data) {
        setFeed(res.data);
      }
    };
    loadHome();
  }, [language]);
  const getMarqueeItems = () => {
    if (!feed) return [];
    
    // If we have notices with marquee enabled, use those (they include emergency notices)
    if (feed.notices && feed.notices.length > 0) {
      const marqueeNotices = feed.notices.filter(n => n.marqueeEnabled);
      if (marqueeNotices.length > 0) {
        return marqueeNotices.map(n => ({
          id: n.id,
          text: n.title,
          isEmergency: n.emergency,
          priority: n.priority
        }));
      }
    }
    
    // Fallback to announcements
    if (feed.announcements && feed.announcements.length > 0) {
      return feed.announcements.map((a: any) => ({
        id: a.id,
        text: a.title || a.text || '',
        isEmergency: false
      }));
    }
    
    return [];
  };

  const marqueeItems = getMarqueeItems();

  return (
    <div className='font-poppins bg-white min-h-screen pb-20'>
      <MobileHeader />
      {marqueeItems.length > 0 && (
        <AnnouncementBar announcements={marqueeItems} />
      )}
      <SearchBar />
      <HeroCarousel banners={feed?.banners} />
      <MobileQuickActions />
      <LatestUpdates />
    </div>
  );
}
