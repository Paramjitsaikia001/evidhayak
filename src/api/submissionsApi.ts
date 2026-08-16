import { axiosClient } from './axiosClient';
import { MOCK_TAXONOMY_TREE } from '../constants/mockTaxonomy';

const USE_MOCK_DATA = false; // Turned off to use the real database

export interface SubmissionAttachmentRequest {
  url: string;
  mediaType: string;
}

export interface CreateSubmissionRequest {
  type: string;
  categoryId?: string;
  subject?: string;
  description?: string;
  gpsLat?: number;
  gpsLng?: number;
  wardId?: string;
  attachments?: SubmissionAttachmentRequest[];
}

export interface TaxonomyNode {
  id: string;
  name: string;
  hasChildren: boolean;
  other: boolean;
  container: boolean;
  kind: string;
  systemCode: string;
}

export const submissionsApi = {
  getCategories: async (type: string, parentId?: string) => {
    if (USE_MOCK_DATA && type === 'GRIEVANCE') {
      const key = parentId || 'root';
      const mockData = MOCK_TAXONOMY_TREE[key] || [];
      return { success: true, data: mockData };
    }

    const url = parentId 
      ? `/submission-taxonomy?type=${type}&parentId=${parentId}`
      : `/submission-taxonomy?type=${type}`;
    const response = await axiosClient.get(url);
    return response.data;
  },

  create: async (data: CreateSubmissionRequest) => {
    const response = await axiosClient.post('/submissions', data);
    return response.data;
  },
  
  listMine: async (page = 0, size = 20) => {
    const response = await axiosClient.get(`/submissions/mine?page=${page}&size=${size}`);
    return response.data;
  },
  
  getMine: async (id: string) => {
    const response = await axiosClient.get(`/submissions/mine/${id}`);
    return response.data;
  },
};
