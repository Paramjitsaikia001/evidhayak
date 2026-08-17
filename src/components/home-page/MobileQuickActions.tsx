import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ICONS } from "../../constants/icons";
import { useLanguage } from "../../contexts/LanguageContext";

const actions = [
  {
    id: "grievance",
    icon: ICONS.raise,
    labelKey: 'submitGrievance',
    color: "bg-brand-bg-secondary text-white",
  },
  {
    id: "suggestion",
    icon: ICONS.idea,
    labelKey: "shareSuggestion",
    color: "bg-brand-bg-secondary text-white",
  },
  {
    id: "eyesore",
    icon: ICONS.eye,
    labelKey: "reportEyeSore",
    color: "bg-brand-bg-secondary text-white",
  },
];

export default function MobileQuickActions({
  hideTitle = false,
}: {
  hideTitle?: boolean;
}) {
  const {t} = useLanguage()
  const navigate = useNavigate();
  return (
    <div className={`px-4 ${hideTitle ? "py-0" : "py-4"} bg-white`}>
      {!hideTitle && (
        <h3 className="text-lg font-bold text-gray-900 mb-4">{t('quickActions')}</h3>
      )}
      <div className="flex gap-4 overflow-hiden pb-4">
        {actions.map((action) => (
          <motion.button
            key={action.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/submit', { state: { type: action.id === 'grievance' ? 'GRIEVANCE' : action.id === 'suggestion' ? 'SUGGESTION' : 'EYE_SORE' } })}
            className={` rounded-3xl ${action.color} flex flex-col items-center justify-center p-4 snap-start shadow-sm flex-1 min-w-0`}
          >
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-3">
              <action.icon style={{ fontSize: 24 }} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-center leading-tight">
              {t(action.labelKey).split('\n').map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
