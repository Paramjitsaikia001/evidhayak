import { motion } from 'framer-motion';
import { ICONS } from "../../constants/icons";
import { useLanguage } from '../../contexts/LanguageContext';
export default function AnnouncementBar() {
  const { t } = useLanguage();
  return (
    <div className="flex bg-white overflow-hidden border-y border-gray-100">
      <div className="bg-[#D32F2F] text-white p-2  font-bold text-xs z-10 tracking-tighter flex items-center gap-1 whitespace-nowrap">
        <ICONS.complaint style={{ fontSize: 16 }} fill='white' className='text-[#D32F2F]'/>
        {t('marqueeEmergency')}
      </div>
      <div className="flex-1 relative overflow-hidden flex items-center bg-[#FFF9F9]">
        <motion.div 
          className="whitespace-nowrap absolute text-[#D32F2F] font-medium text-sm flex gap-8 items-center"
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
          <span>Health Camp – August 15, 2026</span>
          <span className="w-2 h-2 rounded-full bg-[#D32F2F] opacity-50"></span>
          <span>Public Hearing for New Water Project – August 20, 2026</span>
          <span className="w-2 h-2 rounded-full bg-[#D32F2F] opacity-50"></span>
          <span>Road Closure near Dispur Market</span>
          <span className="w-2 h-2 rounded-full bg-[#D32F2F] opacity-50"></span>
          <span>Health Camp – August 15, 2026</span>
        </motion.div>
      </div>
    </div>
  );
}
