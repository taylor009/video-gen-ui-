import { api } from '@/utils/axiosHelperFunction.ts';
import { handleApiError } from '@/utils/axiosHelperFunction.ts';

// Function to upload EDL file
export const uploadEdlFile = async (file: File) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await api.post('/edl/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Function to get an EDL file by fileName
export const getEdlFile = async (fileName: string) => {
  try {
    const response = await api.get(`/edl/${fileName}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Function to update an EDL file by fileName
export const updateEdlFile = async (fileName: string, data: object) => {
  try {
    const response = await api.patch(`/edl/${fileName}`, data);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};

// Function to delete an EDL file by fileName
export const deleteEdlFile = async (fileName: string) => {
  try {
    const response = await api.delete(`/edl/${fileName}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
};
