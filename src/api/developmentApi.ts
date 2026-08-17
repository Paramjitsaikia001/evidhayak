import { axiosClient } from './axiosClient';

export interface ContentSection {
  id: string;
  code: string;
  label: string;
  description?: string;
  translationsMap: Record<string, { label: string; description?: string }>;
  usesCmsItems: boolean;
  contentSource?: string;
}

export interface ContentCategory {
  id: string;
  label: string;
  description?: string;
  translationsMap: Record<string, { label: string; description?: string }>;
}

export interface DevelopmentContentItem {
  id: string;
  title: string;
  body: string;
  summary?: string;
  coverImageUrl?: string;
  createdAt: string;
  sectionId?: string;
  categoryId?: string;
  translationsMap?: Record<string, any>;
}

export interface DevelopmentProject {
  id: string;
  title: string;
  description: string;
  status: string;
  budgetAmount?: number;
  contractorName?: string;
  completionPercentage?: number;
  startDate?: string;
  endDate?: string;
  coverImageUrl?: string;
  categoryId?: string;
  sectionId?: string;
  translationsMap?: Record<string, any>;
}

export const developmentApi = {
  getSections: async (): Promise<{ success: boolean; data?: ContentSection[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/development/sections', { headers: { 'Accept-Language': 'en' } });
      return { success: true, data: response.data?.data || response.data };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  getCategories: async (sectionId: string): Promise<{ success: boolean; data?: ContentCategory[]; message?: string }> => {
    try {
      const response = await axiosClient.get(`/content/development/sections/${sectionId}/categories`, { headers: { 'Accept-Language': 'en' } });
      return { success: true, data: response.data?.data || response.data };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  getItems: async (params?: { sectionId?: string; categoryId?: string }): Promise<{ success: boolean; data?: DevelopmentContentItem[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/development/items', { params });
      return { success: true, data: response.data?.data || response.data };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },

  getProjects: async (params?: { sectionId?: string; categoryId?: string; status?: string }): Promise<{ success: boolean; data?: DevelopmentProject[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/projects', { params });
      return { success: true, data: response.data?.data || response.data };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }
};
