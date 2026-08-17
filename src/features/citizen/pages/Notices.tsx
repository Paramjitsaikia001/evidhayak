
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../../../constants/icons';
import { useLanguage } from '../../../contexts/LanguageContext';
import { noticeApi } from '../../../api/noticeApi';
import type { Notice } from '../../../api/noticeApi';
import { format } from 'date-fns';
import Loader from '../../../components/common/Loader';

export default function Notices() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      setLoading(true);
      const res = await noticeApi.getNotices();
      if (res.success && res.data) {
        setNotices(res.data);
      }
      setLoading(false);
    };
    fetchNotices();
  }, [language]);

  const stripHtml = (html: string) => {
    // Simple HTML strip if the user wants to hide tags, 
    // but the screenshot showed raw tags. We will just render as text.
    return html; 
  };

  const getLevelConfig = (level: string, emergency: boolean) => {
    if (emergency) {
      return {
        accentColor: '#D32F2F',
        bgColor: '#D32F2F',
        label: t('marqueeEmergency') || 'EMERGENCY',
        icon: <ICONS.complaint style={{ fontSize: 11 }} fill='currentColor' className="text-white" />,
        filled: true,
        textColor: 'text-white'
      };
    }
    const lvl = level?.toLowerCase();
    switch (lvl) {
      case 'high':
        return {
          accentColor: '#E64A19',
          bgColor: '#E64A19',
          label: t('marqueeHigh') || 'HIGH PRIORITY',
          icon: <ICONS.notification style={{ fontSize: 11 }} className="text-white" />,
          filled: true,
          textColor: 'text-white'
        };
      case 'medium':
        return {
          accentColor: '#F57C00',
          bgColor: '#F57C00',
          label: t('marqueeAlert') || 'ALERT',
          icon: <ICONS.about style={{ fontSize: 11 }} className="text-white" />,
          filled: true,
          textColor: 'text-white'
        };
      default:
        return {
          accentColor: '#78909C',
          bgColor: '#78909C1A', // 10% opacity
          label: t('marqueeNotice') || 'NOTICE',
          icon: <ICONS.announcement style={{ fontSize: 11 }} className="text-[#78909C]" />,
          filled: false,
          textColor: 'text-[#78909C]'
        };
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col font-poppins pb-20">
      {/* App Bar */}
      <div className="bg-white px-4 h-14 flex items-center shadow-sm z-10 sticky top-0">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-[#1A1A1A] rounded-full hover:bg-gray-100 transition-colors absolute"
        >
          <ICONS.leftside className="text-[20px]" />
        </button>
        <div className="flex-1 text-center">
          <h1 className="text-[17px] font-bold text-[#1A1A1A]">
            Notices
          </h1>
        </div>
      </div>

      <div className="px-4 py-4 space-y-3">
        {loading ? (
          <div className="flex justify-center py-10"><Loader /></div>
        ) : notices.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            {language === 'as' ? 'কোনো জাননী নাই' : 'No notices available.'}
          </div>
        ) : (
          notices.map((notice) => {
            const config = getLevelConfig(notice.priority, notice.emergency);
            return (
              <div 
                key={notice.id} 
                onClick={() => navigate(`/notice/${notice.id}`, { state: { item: { ...notice, body: notice.description, createdAt: notice.publishedAt } } })}
                className="bg-white rounded-2xl p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-[#E5E7EB] cursor-pointer"
              >
                {/* Badge Row */}
                <div className="flex justify-between items-center mb-2.5">
                  <div 
                    className={`flex items-center gap-1 px-2 py-1 rounded-full ${!config.filled ? 'border border-[#78909C]/30' : ''}`}
                    style={{ backgroundColor: config.bgColor }}
                  >
                    {config.icon}
                    <span className={`text-[10px] font-extrabold tracking-wide ${config.textColor}`}>
                      {config.label}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-[#B0B0B0]">
                    {notice.publishedAt ? format(new Date(notice.publishedAt), 'dd MMM yyyy') : format(new Date(notice.createdAt), 'dd MMM yyyy')}
                  </span>
                </div>
                
                {/* Title */}
                <h3 className="font-bold text-[#1A1A1A] text-[15px] leading-[1.35] mb-1.5">
                  {notice.title}
                </h3>
                
                {/* Description */}
                {notice.description && (
                  <>
                    <p className="text-[13px] text-[#757575] line-clamp-2 leading-[1.45] mb-2.5">
                      {stripHtml(notice.description)}
                    </p>
                    
                    {/* View more link */}
                    <div className="flex justify-end">
                      <div className="flex items-center text-[#E08538]">
                        <span className="text-[12px] font-bold mr-0.5">
                          View more
                        </span>
                        <ICONS.arrowForward style={{ fontSize: 10 }} strokeWidth={2} />
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
