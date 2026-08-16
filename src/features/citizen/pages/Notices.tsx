
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';

const MOCK_NOTICES = [
  {
    id: 'n1',
    title: 'New Traffic Regulations for NH-37',
    description: 'Due to ongoing flyover construction, heavy vehicles will be diverted from 8 AM to 8 PM.',
    level: 'high',
    publishedAt: '2 hours ago',
  },
  {
    id: 'n2',
    title: 'Water Supply Disruption',
    description: 'Water supply in Ward 14 will be disrupted tomorrow due to pipeline maintenance.',
    level: 'emergency',
    publishedAt: '5 hours ago',
  },
  {
    id: 'n3',
    title: 'Free Health Camp',
    description: 'A free health camp is organized at the community hall this Sunday.',
    level: 'low',
    publishedAt: '1 day ago',
  }
];

export default function Notices() {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const getLevelStyle = (level: string) => {
    switch (level) {
      case 'emergency': return 'bg-red-50 border-red-500 text-red-700';
      case 'high': return 'bg-orange-50 border-orange-500 text-orange-700';
      case 'medium': return 'bg-yellow-50 border-yellow-500 text-yellow-700';
      default: return 'bg-blue-50 border-blue-500 text-blue-700';
    }
  };

  const getLevelLabel = (level: string) => {
    if (language === 'as') {
      switch (level) {
        case 'emergency': return 'জৰুৰী';
        case 'high': return 'উচ্চ';
        case 'medium': return 'মধ্যমীয়া';
        default: return 'সাধাৰণ';
      }
    }
    return level.toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-poppins pb-20">
      <div className="bg-white px-4 pt-4 pb-4 shadow-sm z-10 sticky top-0">
        <div className="flex items-center mb-1">
          <button 
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          >
            <ICONS.leftside className="text-xl" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 ml-1">
            {language === 'as' ? 'জাননীসমূহ' : 'Notices & Updates'}
          </h1>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        {MOCK_NOTICES.map((notice) => (
          <div 
            key={notice.id} 
            className={`bg-white rounded-2xl p-4 shadow-sm border-l-4 ${getLevelStyle(notice.level).split(' ')[1]} border-t border-b border-r border-gray-100`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${getLevelStyle(notice.level).split(' ')[0]} ${getLevelStyle(notice.level).split(' ')[2]}`}>
                {getLevelLabel(notice.level)}
              </span>
              <span className="text-xs text-gray-400">{notice.publishedAt}</span>
            </div>
            <h3 className="font-bold text-gray-900 text-[15px] mb-1.5 leading-tight">{notice.title}</h3>
            <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{notice.description}</p>
            
            <button 
              onClick={() => navigate(`/notice/${notice.id}`)}
              className="mt-3 text-brand-orange text-sm font-semibold flex items-center"
            >
              Read More <ICONS.arrowForward style={{ fontSize: 16 }} className="ml-1" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
