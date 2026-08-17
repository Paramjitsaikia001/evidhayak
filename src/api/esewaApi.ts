import { axiosClient } from './axiosClient';

export interface SewaService {
  id: string;
  title?: string;
  name?: string;
  description?: string;
  link?: string;
  categoryId?: string;
  categoryName?: string;
}

export interface SewaScheme {
  id: string;
  title?: string;
  name?: string;
  description?: string;
  link?: string;
  categoryId?: string;
  categoryName?: string;
}

export interface SewaKendra {
  id: string;
  name: string;
  officeAddress?: string;
  contactNumber?: string;
  googleMapsUrl?: string;
  operatingDays?: string;
  officeTimings?: string;
  availableServices?: string;
}

const sanitize = (value: any): string | undefined => {
  if (!value) return undefined;
  const str = String(value).trim();
  if (str === '') return undefined;
  const lower = str.toLowerCase();
  if (lower === 'null' || lower === 'n/a' || lower === '-') return undefined;
  if (str === 'শূণ্য' || str === 'শূন্য') return undefined;
  return str;
};

export const esewaApi = {
  getServices: async (language: string, params?: { limit?: number, category?: string }): Promise<{ success: boolean; data?: SewaService[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/services', {
        params,
        headers: { 'Accept-Language': language }
      });
      let items: any[] = [];
      if (response.data?.data?.content) items = response.data.data.content;
      else if (response.data?.content) items = response.data.content;
      else if (Array.isArray(response.data?.data)) items = response.data.data;
      else if (Array.isArray(response.data)) items = response.data;
      
      const sanitized = items.map(item => ({
        ...item,
        title: sanitize(item.title) || sanitize(item.name),
        description: sanitize(item.description),
        link: sanitize(item.link) || sanitize(item.url),
      })) as SewaService[];
      
      return { success: true, data: sanitized };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },
  
  getSchemes: async (language: string, params?: { limit?: number }): Promise<{ success: boolean; data?: SewaScheme[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/schemes', {
        params,
        headers: { 'Accept-Language': language }
      });
      let items: any[] = [];
      if (response.data?.data?.content) items = response.data.data.content;
      else if (response.data?.content) items = response.data.content;
      else if (Array.isArray(response.data?.data)) items = response.data.data;
      else if (Array.isArray(response.data)) items = response.data;
      
      const sanitized = items.map(item => ({
        ...item,
        title: sanitize(item.title) || sanitize(item.name),
        description: sanitize(item.description),
        link: sanitize(item.link) || sanitize(item.url),
      })) as SewaScheme[];

      return { success: true, data: sanitized };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  },
  
  getKendras: async (language: string): Promise<{ success: boolean; data?: SewaKendra[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/sewa-kendras', {
        headers: { 'Accept-Language': language }
      });
      let items: any[] = [];
      if (response.data?.data?.content) items = response.data.data.content;
      else if (response.data?.content) items = response.data.content;
      else if (Array.isArray(response.data?.data)) items = response.data.data;
      else if (Array.isArray(response.data)) items = response.data;
      
      const sanitized = items.map(item => ({
        ...item,
        name: sanitize(item.name) || 'Sewa Kendra',
        officeAddress: sanitize(item.officeAddress),
        operatingDays: sanitize(item.operatingDays),
        officeTimings: sanitize(item.officeTimings),
        availableServices: sanitize(item.availableServices),
        contactNumber: sanitize(item.contactNumber),
        googleMapsUrl: sanitize(item.googleMapsUrl) || sanitize(item.locationUrl),
      })) as SewaKendra[];

      return { success: true, data: sanitized };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }
};
