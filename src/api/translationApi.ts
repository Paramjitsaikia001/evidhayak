import { axiosClient } from './axiosClient';

export interface TranslationPreviewRequest {
  fields: Record<string, string>;
  targetLanguages: string[];
}

export interface TranslationPreviewResponse {
  translations: Record<string, Record<string, string>>;
}

export const translationApi = {
  previewTranslation: async (data: TranslationPreviewRequest): Promise<TranslationPreviewResponse> => {
    const response = await axiosClient.post('/translations/preview', data);
    // Based on standard envelope, the data is inside response.data.data or response.data.
    // If the backend wraps it in { success: true, data: { translations: ... } }, it's response.data.data
    // Let's assume standard wrapper
    return response.data.data || response.data;
  },
};
