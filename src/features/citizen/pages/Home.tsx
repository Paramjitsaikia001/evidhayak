import MobileHeader from '../../../components/home-page/MobileHeader';
import AnnouncementBar from '../../../components/home-page/AnnouncementBar';
import SearchBar from '../../../components/home-page/SearchBar';
import HeroCarousel from '../../../components/home-page/HeroCarousel';
import MobileQuickActions from '../../../components/home-page/MobileQuickActions';
import LatestUpdates from '../../../components/home-page/LatestUpdates';

export default function Dashboard() {
  return (
    <div className='font-poppins bg-white min-h-screen'>
      <MobileHeader />
      <AnnouncementBar />
      <SearchBar />
      <HeroCarousel />
      <MobileQuickActions />
      <LatestUpdates />
    </div>
  );
}
