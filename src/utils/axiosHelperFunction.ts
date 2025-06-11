import axios from 'axios';

// Create an axios instance
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://0.0.0.0:8080',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Custom error handler
export const handleApiError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      console.error('API Error:', error.response.data);
      throw new Error(error.response.data.message || 'API Error');
    } else if (error.request) {
      console.error('Network Error:', error.message);
      throw new Error('Network Error');
    } else {
      console.error('Error:', error.message);
      throw new Error(error.message);
    }
  } else {
    console.error('Unknown Error:', error);
    throw new Error('Unknown Error');
  }
};
