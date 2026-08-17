import { axiosClient } from './axiosClient';

export interface AnnualReport {
  id: string;
  title: string;
  description?: string;
  publishedAt?: string;
  documentUrl?: string;
  thumbnailUrl?: string;
}

export const annualReportApi = {
  getReports: async (language: string, params?: { limit?: number }): Promise<{ success: boolean; data?: AnnualReport[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/annual-reports', {
        params,
        headers: { 'Accept-Language': language }
      });
      let reports: AnnualReport[] = [];
      if (response.data?.data?.content) {
        reports = response.data.data.content;
      } else if (response.data?.content) {
        reports = response.data.content;
      } else if (Array.isArray(response.data?.data)) {
        reports = response.data.data;
      } else if (Array.isArray(response.data)) {
        reports = response.data;
      }
      return { success: true, data: reports };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }
};
