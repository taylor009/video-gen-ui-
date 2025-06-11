// src/types/index.ts
/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Render {
  id: number;
  customer_id?: string;
  created_at?: string;
  story_id: string;
  story_id_title?: string;
  description?: string;
  template: string;
  template_title?: string;
  url?: string;
  share_url?: string;
  viewed: boolean;
  state: RenderState;
  source?: RenderSource;
  share_code: string;
  sub_source?: string | null;
  title: string | null;
  liked: boolean;
  media?: string[];
  resolution?: string;
  audio?: string | null;
  version?: number | null;
  display_name?: string;
  preview_url?: string;
}

export interface TrailerPayload {
  biz_name: string;
  url: string;
  end_titles: string;
  end_subtitles: string;
  image_size: string;
  mood: string;
  enable_ai_cropping: boolean;
  wants_music: boolean;
  agency?: string;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  description: string;
  renderUrl: string;
  shareUrl: string;
  thumbnail: string;
  created_at: string;
}

export interface VibeOptions {
  mood: string;
  // imageSize: string;
  // wantsMusic: boolean;
  // endTitles: string;
  // endSubtitles: string;
  // enableAICropping: boolean;
}

export interface Data {
  url: string;
  vibeOptions?: VibeOptions;
  agency?: string;
  address?: string;
  businessInfo?: {
    name: string;
    id: string;
  };
  source?: string;
}

export enum RenderState {
  CREATED = 1,
  PROCESSING = 2,
  PROCESSED = 3,
  ERROR = 4,
}

export enum RenderSource {
  YELP = 'yelp',
  ZILLOW = 'zillow',
  UPLOAD = 'upload',
}

// Assuming Trailer differs by including preview and duration properties
export interface Trailer extends Render {
  preview_url?: string;
  duration?: number; // Duration in seconds
}

// Actions and Payloads
export enum VideoActionTypes {
  FETCH_VIDEOS_START = 'FETCH_VIDEOS_START',
  FETCH_VIDEOS_SUCCESS = 'FETCH_VIDEOS_SUCCESS',
  FETCH_VIDEOS_FAILURE = 'FETCH_VIDEOS_FAILURE',
  LIKE_VIDEO_START = 'LIKE_VIDEO_START',
  LIKE_VIDEO_SUCCESS = 'LIKE_VIDEO_SUCCESS',
  LIKE_VIDEO_FAILURE = 'LIKE_VIDEO_FAILURE',
  DELETE_VIDEO_START = 'DELETE_VIDEO_START',
  DELETE_VIDEO_SUCCESS = 'DELETE_VIDEO_SUCCESS',
  DELETE_VIDEO_FAILURE = 'DELETE_VIDEO_FAILURE',
  UPDATE_VIDEO_STATUS_START = 'UPDATE_VIDEO_STATUS_START',
  UPDATE_VIDEO_STATUS_SUCCESS = 'UPDATE_VIDEO_STATUS_SUCCESS',
  UPDATE_VIDEO_STATUS_FAILURE = 'UPDATE_VIDEO_STATUS_FAILURE',
  MAKE_TRAILER_START = 'MAKE_TRAILER_START',
  MAKE_TRAILER_SUCCESS = 'MAKE_TRAILER_SUCCESS',
  MAKE_TRAILER_FAILURE = 'MAKE_TRAILER_FAILURE',
  UPLOAD_MEDIA_START = 'UPLOAD_MEDIA_START',
  UPLOAD_MEDIA_SUCCESS = 'UPLOAD_MEDIA_SUCCESS',
  UPLOAD_MEDIA_FAILURE = 'UPLOAD_MEDIA_FAILURE',
  FETCH_AVAILABLE_SHOTS_START = 'FETCH_AVAILABLE_SHOTS_START',
  FETCH_AVAILABLE_SHOTS_SUCCESS = 'FETCH_AVAILABLE_SHOTS_SUCCESS',
  FETCH_AVAILABLE_SHOTS_FAILURE = 'FETCH_AVAILABLE_SHOTS_FAILURE',
  REGENERATE_VIDEO_START = 'REGENERATE_VIDEO_START',
  REGENERATE_VIDEO_SUCCESS = 'REGENERATE_VIDEO_SUCCESS',
  REGENERATE_VIDEO_FAILURE = 'REGENERATE_VIDEO_FAILURE',
  EDIT_VIDEO_START = 'EDIT_VIDEO_START',
  EDIT_VIDEO_SUCCESS = 'EDIT_VIDEO_SUCCESS',
  EDIT_VIDEO_FAILURE = 'EDIT_VIDEO_FAILURE',
  SET_VIDEOS_PAGE = 'SET_VIDEOS_PAGE',
}

// Example action interface
export interface FetchVideosAction {
  type: VideoActionTypes.FETCH_VIDEOS_START;
  payload?: any; // Define specific payload structure
}

export interface FetchVideosSuccessAction {
  type: typeof VideoActionTypes.FETCH_VIDEOS_SUCCESS;
  payload: {
    videos: Render[];
    total: number;
    page: number;
    size: number;
    hasMore: boolean;
  };
}

export interface FetchVideosFailureAction {
  type: VideoActionTypes.FETCH_VIDEOS_FAILURE;
  payload: { error: string };
}

export interface LikeVideoStartAction {
  type: VideoActionTypes.LIKE_VIDEO_START;
  payload: { videoId: string; sessionToken: string };
}

export interface LikeVideoSuccessAction {
  type: VideoActionTypes.LIKE_VIDEO_SUCCESS;
  payload: { videoId: string };
}

export interface LikeVideoFailureAction {
  type: VideoActionTypes.LIKE_VIDEO_FAILURE;
  payload: { videoId: string; error: string };
}

// Delete video
export interface DeleteVideoStartAction {
  type: VideoActionTypes.DELETE_VIDEO_START;
  payload: { videoId: string; sessionToken: string };
}

export interface DeleteVideoSuccessAction {
  type: VideoActionTypes.DELETE_VIDEO_SUCCESS;
  payload: { videoId: string };
}

export interface DeleteVideoFailureAction {
  type: VideoActionTypes.DELETE_VIDEO_FAILURE;
  payload: { videoId: string; error: string };
}
export interface UpdateVideoStatusStartAction {
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_START;
  payload: { videoId: string; status: RenderState; sessionToken: string };
}

export interface UpdateVideoStatusSuccessAction {
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_SUCCESS;
  payload: { videoId: string; status: RenderState };
}

export interface UpdateVideoStatusFailureAction {
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_FAILURE;
  payload: { videoId: string; error: string };
}

// Make Trailer
export interface MakeTrailerStartAction {
  type: VideoActionTypes.MAKE_TRAILER_START;
  payload: Trailer & { sessionToken: string };
}

export interface MakeTrailerSuccessAction {
  type: VideoActionTypes.MAKE_TRAILER_SUCCESS;
  payload: { trailer: Trailer };
}

export interface MakeTrailerFailureAction {
  type: VideoActionTypes.MAKE_TRAILER_FAILURE;
  payload: { error: string };
}

export const uploadMediaStart = (formData: FormData, sessionToken: string) => ({
  type: VideoActionTypes.UPLOAD_MEDIA_START,
  payload: { formData, sessionToken },
});

export const uploadMediaSuccess = (response: any) => ({
  type: VideoActionTypes.UPLOAD_MEDIA_SUCCESS,
  payload: response,
});

export const uploadMediaFailure = (error: string) => ({
  type: VideoActionTypes.UPLOAD_MEDIA_FAILURE,
  payload: error,
});

export const regenerateVideoStart = (
  videoId: string,
  sessionToken: string,
) => ({
  type: VideoActionTypes.REGENERATE_VIDEO_START,
  payload: { videoId, sessionToken },
});

export const regenerateVideoSuccess = (videoId: string) => ({
  type: VideoActionTypes.REGENERATE_VIDEO_SUCCESS,
  payload: { videoId },
});

export const regenerateVideoFailure = (error: string) => ({
  type: VideoActionTypes.REGENERATE_VIDEO_FAILURE,
  payload: error,
});

export const editVideoStart = (videoId: string, sessionToken: string) => ({
  type: VideoActionTypes.EDIT_VIDEO_START,
  payload: { videoId, sessionToken },
});

export const editVideoSuccess = (videoId: string) => ({
  type: VideoActionTypes.EDIT_VIDEO_SUCCESS,
  payload: { videoId },
});

export const editVideoFailure = (error: string) => ({
  type: VideoActionTypes.EDIT_VIDEO_FAILURE,
  payload: error,
});

// Additional utility and helper types
export type ApiErrorResponse = {
  error: boolean;
  message: string;
};

// Grouping renders for UI display
export type GroupedRenders = Record<string, Render[]>;

// Example for handling API responses, optionally include error handling
export interface ApiResponse<T> {
  data: T;
  error?: ApiErrorResponse;
}

// Using ApiResponse
// ApiResponse<Render[]> for fetch videos
// ApiResponse<Trailer> for a single trailer response

// Define more types as your application requires...
