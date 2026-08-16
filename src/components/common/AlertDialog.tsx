
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';

interface AlertDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export default function AlertDialog({ isOpen, title, message, onClose }: AlertDialogProps) {
  const { language } = useLanguage();
  
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl p-6 flex flex-col font-poppins"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {title}
            </h2>
            <p className="text-gray-600 text-[15px] leading-relaxed mb-8">
              {message}
            </p>
            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="text-[#e07a3e] font-bold text-sm tracking-wide uppercase hover:bg-orange-50 px-4 py-2 rounded-lg transition-colors"
              >
                {language === 'as' ? 'ঠিক আছে' : 'OK'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
