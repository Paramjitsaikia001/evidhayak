import { axiosClient } from './axiosClient';


export interface HomeFeed {
  banners: HomeBanner[];
  announcements: HomeAnnouncement[];
  notices: HomeNotice[];
  latestProjects: HomeProject[];
}

export interface HomeBanner {
  id: string;
  imageUrl: string;
  actionUrl?: string;
  title?: string;
}

export interface HomeAnnouncement {
  id: string;
  text: string;
  link?: string;
}

export interface HomeNotice {
  id: string;
  title: string;
  description?: string;
  emergency: boolean;
  marqueeEnabled: boolean;
  priority?: string;
  publishedAt?: string;
  createdAt: string;
}

export interface HomeProject {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
}

export const homeApi = {
  getHomeFeed: async (language: string, params?: { announcementLimit?: number }): Promise<{ success: boolean; data?: HomeFeed; message?: string }> => {
    try {
      const response = await axiosClient.get('/content/home', {
        params,
        headers: { 'Accept-Language': language }
      });
      
      const data = response.data?.data || response.data;
      return { success: true, data };
    } catch (error: any) {
      return { success: false, message: error.message };
    }
  }
};
