import { axiosClient } from './axiosClient';

export interface Contact {
  id: string;
  name: string;
  subtitle?: string;
  phoneNumber: string;
  emergency: boolean;
  categoryId?: string;
  categoryName?: string;
}

export const directoryApi = {
  getContacts: async (language: string, params?: { categoryId?: string }): Promise<{ success: boolean; data?: Contact[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/contacts', {
        params,
        headers: { 'Accept-Language': language }
      });
      let contacts: Contact[] = [];
      if (response.data?.data?.content) {
        contacts = response.data.data.content;
      } else if (response.data?.content) {
        contacts = response.data.content;
      } else if (Array.isArray(response.data?.data)) {
        contacts = response.data.data;
      } else if (Array.isArray(response.data)) {
        contacts = response.data;
      }
      return { success: true, data: contacts };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }
};
