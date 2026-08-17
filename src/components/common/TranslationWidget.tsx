
import { useLanguage } from '../../contexts/LanguageContext';
import { useContentTranslation } from '../../hooks/useContentTranslation';
import TranslateIcon from '@mui/icons-material/Translate';
import CircularProgress from '@mui/material/CircularProgress';

interface TranslationWidgetProps {
  fields: Record<string, string>;
  onTranslate: (translations: Record<string, string>, targetLang: string) => void;
  targetLanguages?: string[];
  disabled?: boolean;
}

export default function TranslationWidget({
  fields,
  onTranslate,
  targetLanguages = ['as'],
  disabled = false,
}: TranslationWidgetProps) {
  
  const { autoTranslate, isTranslating, error } = useContentTranslation();

  const handleTranslate = async () => {
    const result = await autoTranslate(fields, targetLanguages);
    if (result) {
      targetLanguages.forEach((lang) => {
        if (result[lang]) {
          onTranslate(result[lang], lang);
        }
      });
    }
  };

  const hasEmptyFields = Object.values(fields).every((val) => !val || !val.trim());

  return (
    <div className="flex flex-col gap-2 my-4">
      <button
        type="button"
        onClick={handleTranslate}
        disabled={disabled || isTranslating || hasEmptyFields}
        className="flex items-center justify-center gap-2 w-full bg-blue-50 text-blue-600 border border-blue-100 py-3 px-4 rounded-xl font-bold hover:bg-blue-100 transition-colors disabled:opacity-50"
      >
        {isTranslating ? (
          <CircularProgress size={20} color="inherit" />
        ) : (
          <TranslateIcon fontSize="small" />
        )}
        <span>{isTranslating ? 'Translating...' : 'Auto-Translate to Assamese'}</span>
      </button>

      {error && <p className="text-red-500 text-xs font-medium px-1">{error}</p>}
    </div>
  );
}
