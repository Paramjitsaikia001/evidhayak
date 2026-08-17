import { useState } from 'react';
import { translationApi } from '../api/translationApi';

export function useContentTranslation() {
  const [isTranslating, setIsTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const autoTranslate = async (
    fields: Record<string, string>,
    targetLanguages: string[] = ['as']
  ): Promise<Record<string, Record<string, string>> | null> => {
    setIsTranslating(true);
    setError(null);

    // Filter out empty fields to avoid unnecessary translation
    const fieldsToTranslate = Object.entries(fields).reduce((acc, [key, value]) => {
      if (value && value.trim()) {
        acc[key] = value;
      }
      return acc;
    }, {} as Record<string, string>);

    if (Object.keys(fieldsToTranslate).length === 0) {
      setIsTranslating(false);
      return null;
    }

    try {
      const response = await translationApi.previewTranslation({
        fields: fieldsToTranslate,
        targetLanguages,
      });
      return response.translations;
    } catch (err: any) {
      console.error('Translation error:', err);
      setError(err?.response?.data?.message || 'Failed to translate content');
      return null;
    } finally {
      setIsTranslating(false);
    }
  };

  return { autoTranslate, isTranslating, error };
}
