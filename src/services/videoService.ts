import { api } from '@/utils/axiosHelperFunction.ts';
import { handleApiError } from '@/utils/axiosHelperFunction.ts';

// video API
export const createVideoFromImages = async (data: object) => {
  try {
    const response = await api.post('/video', data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export interface Video {
  videoUrl: string;
  videoKey: string;
  address: string;
  createdAt?: string;
  description?: string;
  title?: string;
}

export const getAllVideos = async () => {
  try {
    const response = await api.get('/video/getAll', {
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getVideos = async () => {
  try {
    const response = await api.get('/video');
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const getVideoById = async (videoKey: string) => {
  try {
    const response = await api.get(`/video/${videoKey}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const deleteVideo = async (videoKey: string) => {
  try {
    console.log('Deleting video:', videoKey);
    const response = await api.delete(`/video/${videoKey}`);
    console.log('Deleted API response:', response);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

export const updateVideo = async (videoKey: string, data: object) => {
  try {
    const response = await api.put(`/video/${videoKey}`, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

interface ScrapeCompassData {
  url: string;
  address: string;
}

export const scrapeCompass = async (data: ScrapeCompassData) => {
  try {
    const response = await api.post('/scraper/scrape-compass', data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};
