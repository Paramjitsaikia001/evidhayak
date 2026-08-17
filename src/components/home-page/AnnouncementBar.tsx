import { motion } from 'framer-motion';
import { ICONS } from "../../constants/icons";
import { useLanguage } from '../../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';

interface MarqueeItem {
  id: string;
  text: string;
  link?: string;
  isEmergency?: boolean;
  priority?: string;
}

interface Props {
  announcements: MarqueeItem[];
}

export default function AnnouncementBar({ announcements }: Props) {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  if (!announcements || announcements.length === 0) return null;

  // Resolve level like Flutter
  const isEmergency = announcements.some(a => a.isEmergency);
  const isHigh = announcements.some(a => a.priority?.toLowerCase() === 'high');
  const isMedium = announcements.some(a => a.priority?.toLowerCase() === 'medium');

  let badgeLabel = t('marqueeNotice');
  let badgeColor = '#E08538'; // normal primaryOrange
  let icon = <ICONS.complaint style={{ fontSize: 16 }} fill='white' className='text-white'/>;
  let textColor = '#5A3311'; // textBrown

  if (isEmergency) {
    badgeLabel = t('marqueeEmergency') || 'EMERGENCY';
    badgeColor = '#D32F2F';
    textColor = '#D32F2F';
  } else if (isHigh) {
    badgeLabel = t('marqueeHigh') || 'HIGH PRIORITY';
    badgeColor = '#E64A19';
    textColor = '#5A3311';
  } else if (isMedium) {
    badgeLabel = t('marqueeAlert') || 'ALERT';
    badgeColor = '#F57C00';
    textColor = '#5A3311';
  }

  return (
    <div 
      className="flex bg-[#FFF7F0] overflow-hidden cursor-pointer"
      onClick={() => navigate('/notices')}
    >
      <div 
        style={{ backgroundColor: badgeColor }} 
        className="text-white px-3 py-2 font-extrabold text-[11px] z-10 tracking-wider flex items-center gap-1 whitespace-nowrap"
      >
        {icon}
        {badgeLabel}
      </div>
      <div className="flex-1 relative overflow-hidden flex items-center bg-transparent">
        <motion.div 
          className="whitespace-nowrap absolute font-semibold text-[13px] flex gap-8 items-center"
          style={{ color: textColor }}
          animate={{ x: [0, -1000] }}
          transition={{ 
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {announcements.map((a) => (
            <div key={a.id} className="flex gap-8 items-center">
              <span>{a.text}</span>
              <span className="w-1.5 h-1.5 rounded-full opacity-50" style={{ backgroundColor: textColor }}></span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
