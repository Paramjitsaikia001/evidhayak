import { axiosClient } from './axiosClient';

export interface MediaItem {
  type: string;
  url: string;
}

export interface FeedItem {
  id: string;
  title: string;
  sectionName: string | null;
  imageUrl: string | null;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
  body: string | null;
  externalLink: string | null;
  media: MediaItem[] | null;
  payload: any | null;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string | null;
  data: T;
  errors: any | null;
}

export interface FeedCategory {
  id: string;
  name: string;
  type: string;
  section: string;
  sectionId?: string;
  sectionName?: string;
}

export const feedApi = {
  getFeed: async (params?: {
    constituencyId?: string;
    sectionId?: string;
    categoryId?: string;
    type?: string;
    search?: string;
    page?: number;
    size?: number;
  }) => {
    const response = await axiosClient.get<ApiResponse<PageResponse<FeedItem>>>('/content/feed', { params });
    return response.data;
  },
  getCategories: async (language?: string) => {
    const response = await axiosClient.get<ApiResponse<FeedCategory[]>>('/content/feed/categories', {
      headers: language ? { 'Accept-Language': language } : undefined
    });
    return response.data;
  }
};
