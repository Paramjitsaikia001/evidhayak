import { axiosClient } from './axiosClient';

export interface Notice {
  id: string;
  title: string;
  description?: string;
  priority: string;
  emergency: boolean;
  publishedAt: string;
  createdAt: string;
}

export const noticeApi = {
  getNotices: async (): Promise<{ success: boolean; data?: Notice[]; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/notices');
      // The API returns a PageResponse which might have a `content` array inside `data`, or directly in `data.data.content`
      let notices: Notice[] = [];
      if (response.data?.data?.content) {
        notices = response.data.data.content;
      } else if (response.data?.content) {
        notices = response.data.content;
      } else if (Array.isArray(response.data?.data)) {
        notices = response.data.data;
      }
      return { success: true, data: notices };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }
};
