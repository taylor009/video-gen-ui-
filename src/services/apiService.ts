// src/services/apiService.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from 'axios';
import { TrailerPayload } from '@/redux/types';

const apiUrl = process.env.NEXT_PUBLIC_BACKEND_HOST
  ? process.env.NEXT_PUBLIC_BACKEND_HOST
  : 'https://editora-backend-coforahd2q-uc.a.run.app';

const getAuthHeader = (sessionToken: string) => ({
  headers: { Authorization: `Bearer ${sessionToken}` },
});

export const fetchVideos = async (sessionToken: string) => {
  try {
    const response = await axios.get(
      `${apiUrl}/render/all`,
      getAuthHeader(sessionToken),
    );
    return response;
  } catch (error) {
    console.error('Error fetching videos:', error);
    throw error;
  }
};

export const uploadMedia = (formData: FormData, sessionToken: string) =>
  axios.post(`${apiUrl}/upload/consumer`, formData, {
    ...getAuthHeader(sessionToken),
    headers: {
      ...getAuthHeader(sessionToken).headers,
      'Content-Type': 'multipart/form-data',
    },
  });

// Render video
export const renderVideo = (payload: any, sessionToken: string) =>
  axios.post(
    `${apiUrl}/video/autogenerate/consumer`,
    payload,
    getAuthHeader(sessionToken),
  );

// Like video
export const likeVideo = (videoId: number, sessionToken: string) =>
  axios.put(
    `${apiUrl}/render/${videoId}/like`,
    {},
    getAuthHeader(sessionToken),
  );

// Delete video
export const deleteVideo = (videoId: number, sessionToken: string) =>
  axios.delete(`${apiUrl}/render/${videoId}`, getAuthHeader(sessionToken));

// Update video View or Like Status
export const updateVideoStatus = (
  videoId: string,
  payload: any,
  sessionToken: string,
) =>
  axios.put(
    `${apiUrl}/render/${videoId}`,
    payload,
    getAuthHeader(sessionToken),
  );

// Fetch Trailers or Renders with Processing Status
export const fetchTrailersWithStatus = (sessionToken: string) =>
  axios.get(`${apiUrl}/render/all`, getAuthHeader(sessionToken));

// Create Trailer
export const createTrailer = (payload: any, sessionToken: string) =>
  axios.post(
    `${apiUrl}/scrape/create_video`,
    payload,
    getAuthHeader(sessionToken),
  );

export const createEditedTrailer = (formData: FormData, sessionToken: string) =>
  axios.post(
    `${apiUrl}/video/autogenerate/consumer`,
    formData,
    getAuthHeader(sessionToken),
  );

// Utility function to determine the endpoint based on the source
const determineEndpoint = (source: string) => {
  switch (source) {
    case 'yelpBusiness':
      return 'scrape/yelp/create_video';
    case 'realEstate':
      return 'scrape/zillow/create_video';
    case 'zillow':
      return 'scrape/zillow/create_video'; // Update this as per your API endpoint
    case 'yelp':
      return 'scrape/yelp/create_video'; // Update this as per your API endpoint
    default:
      throw new Error('Invalid source');
  }
};

// Utility function to prepare the payload based on the source and data
const preparePayload = (data: any, source: string): TrailerPayload => {
  // Here you'd implement the logic that currently resides within handleMakeTrailer
  // for preparing the payload based on whether the source is 'yelpBusiness' or 'realEstate'
  let payload: TrailerPayload;
  if (source === 'yelpBusiness' || source === 'yelp') {
    payload = {
      biz_name: data.businessInfo?.name,
      url: data.businessInfo?.id,
      end_titles: data.vibeOptions?.endTitles,
      end_subtitles: data.vibeOptions?.endSubtitles,
      image_size: data.vibeOptions?.imageSize,
      mood: data.vibeOptions?.mood,
      enable_ai_cropping: data.vibeOptions?.enableAICropping,
      wants_music: data.vibeOptions?.wantsMusic,
      // 'agency' is not required for Yelp business, so it's omitted
    };
  } else if (source === 'realEstate' || source === 'zillow') {
    payload = {
      biz_name: data.address,
      url: data.url,
      agency: data.agency,
      end_titles: data.vibeOptions?.endTitles,
      end_subtitles: data.vibeOptions?.endSubtitles,
      image_size: data.vibeOptions?.imageSize,
      mood: data.vibeOptions?.mood,
      enable_ai_cropping: data.vibeOptions?.enableAICropping,
      wants_music: data.vibeOptions?.wantsMusic,
      // 'agency' is included here, specific to real estate
    };
  } else {
    throw new Error('Invalid source');
  }
  return payload;
};

export const createTrailerWithSource = async (
  data: any,
  source: string,
  sessionToken: string,
) => {
  const endpoint = determineEndpoint(source);
  const payload = preparePayload(data, source);
  return axios.post(
    `${apiUrl}/${endpoint}`,
    payload,
    getAuthHeader(sessionToken),
  );
};

// Fetch Available Shots for Editing
export const fetchAvailableShots = async (
  storyId: string,
  sessionToken: string,
) => {
  try {
    const response = await axios.get(
      `${apiUrl}/story/${storyId}`,
      getAuthHeader(sessionToken),
    );
    return response;
  } catch (error: any) {
    console.error('Error fetching available shots:', error);
    // If error.response exists, it means the server responded with a status code outside of the 2xx range
    if (error.response) {
      console.error(
        'Server responded with status code:',
        error.response.status,
      );
      console.error('Response data:', error.response.data);
      console.error('Response headers:', error.response.headers);
    } else if (error.request) {
      // If error.request exists, it means the request was made but no response was received
      console.error('No response received:', error.request);
    } else {
      // If neither error.response nor error.request exist, it means an error occurred in setting up the request
      console.error('Error setting up the request:', error.message);
    }
    // Log the error config to see the original request configuration
    console.error('Request config:', error.config);
  }
};

// // Liking a video
// export const likeVideo = (
//   videoId: string,
//   liked: boolean,
//   sessionToken: string,
// ) =>
//   axios.put(
//     `${apiUrl}/render/${videoId}`,
//     { liked },
//     getAuthHeader(sessionToken),
//   );
//
