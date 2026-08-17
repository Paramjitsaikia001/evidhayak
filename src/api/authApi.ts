import { axiosClient } from './axiosClient';

export interface OtpRequestStartRequest {
  mobile: string;
}

export interface OtpVerifyRequest {
  requestId: string;
  otp: string;
}

export interface CitizenOnboardingRequest {
  fullName: string;
  epicNumber: string;
  declarationAccepted: boolean;
  gpsLat: number;
  gpsLng: number;
  wardId?: string;
  voterIdDocUrl?: string;
}

export interface UserProfile {
  id: string;
  mobile?: string;
  phone?: string;
  roles: string[];
  displayName?: string;
  epicNumber?: string;
  wardId?: string;
  address?: string;
  status: string;
}

export const authApi = {
  getCurrentUser: async (): Promise<UserProfile> => {
    const response = await axiosClient.get('/auth/me');
    return response.data.data;
  },
  requestOtp: async (data: OtpRequestStartRequest) => {
    const response = await axiosClient.post('/auth/citizen/otp/request', data);
    return response.data.data;
  },
  
  verifyOtp: async (data: OtpVerifyRequest) => {
    const response = await axiosClient.post('/auth/citizen/otp/verify', data);
    return response.data.data;
  },

  submitOnboarding: async (data: CitizenOnboardingRequest) => {
    const response = await axiosClient.post('/auth/citizen/onboarding', data);
    return response.data.data;
  },

  updateOwnProfile: async (data: { displayName?: string; address?: string; wardId?: string; epicNumber?: string }) => {
    const response = await axiosClient.patch('/users/me', data);
    return response.data.data;
  },
};
