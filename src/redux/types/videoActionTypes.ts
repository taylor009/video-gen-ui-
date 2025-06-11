// src/types/videoActionTypes.ts

import { Render, Trailer } from '@/redux/types/index';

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

// Fetch Videos
export interface FetchVideosStartAction {
  type: typeof VideoActionTypes.FETCH_VIDEOS_START;
  payload: {
    sessionToken: string;
    page: number;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [extraProps: string]: any; // This is the index signature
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

// Like video
export interface LikeVideoStartAction {
  type: VideoActionTypes.LIKE_VIDEO_START;
  payload: { renderId: number; sessionToken: string };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [extraProps: string]: any; // This is the index signature
}

export interface LikeVideoSuccessAction {
  type: VideoActionTypes.LIKE_VIDEO_SUCCESS;
  payload: { renderId: number };
}

export interface LikeVideoFailureAction {
  type: VideoActionTypes.LIKE_VIDEO_FAILURE;
  payload: { renderId: number; error: string };
}

// Delete video
export interface DeleteVideoStartAction {
  type: VideoActionTypes.DELETE_VIDEO_START;
  payload: { renderId: number; sessionToken: string };
}

export interface DeleteVideoSuccessAction {
  type: VideoActionTypes.DELETE_VIDEO_SUCCESS;
  payload: { renderId: number };
}

export interface DeleteVideoFailureAction {
  type: VideoActionTypes.DELETE_VIDEO_FAILURE;
  payload: { renderId: number; error: string };
}

// Update video Status
export interface UpdateVideoStatusStartAction {
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_START;
  payload: { renderId: number; status: string };
}

export interface UpdateVideoStatusSuccessAction {
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_SUCCESS;
  payload: { renderId: number; status: string };
}

export interface UpdateVideoStatusFailureAction {
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_FAILURE;
  payload: { renderId: number; error: string };
}

// Make Trailer
export interface MakeTrailerStartAction {
  type: VideoActionTypes.MAKE_TRAILER_START;
  payload: { videoId: string; sessionToken: string };
}

export interface MakeTrailerSuccessAction {
  type: VideoActionTypes.MAKE_TRAILER_SUCCESS;
  payload: { trailer: Trailer };
}

export interface MakeTrailerFailureAction {
  type: VideoActionTypes.MAKE_TRAILER_FAILURE;
  payload: { error: string };
}

// Upload Media
export interface UploadMediaStartAction {
  type: VideoActionTypes.UPLOAD_MEDIA_START;
  payload: { formData: FormData; sessionToken: string };
}

export interface UploadMediaSuccessAction {
  type: VideoActionTypes.UPLOAD_MEDIA_SUCCESS;
  payload: { videoId: string };
}

export interface UploadMediaFailureAction {
  type: VideoActionTypes.UPLOAD_MEDIA_FAILURE;
  payload: { videoId: string; error: string };
}

// Fetch Available Shots
export interface FetchAvailableShotsStartAction {
  type: VideoActionTypes.FETCH_AVAILABLE_SHOTS_START;
  payload: { storyId: string; sessionToken: string };
}

export interface FetchAvailableShotsSuccessAction {
  type: VideoActionTypes.FETCH_AVAILABLE_SHOTS_SUCCESS;
  payload: { shots: Render[] };
}

export interface FetchAvailableShotsFailureAction {
  type: VideoActionTypes.FETCH_AVAILABLE_SHOTS_FAILURE;
  payload: { error: string };
}

export interface RegenerateVideoStartAction {
  type: VideoActionTypes.REGENERATE_VIDEO_START;
  payload: { videoId: string; sessionToken: string };
}

export interface RegenerateVideoSuccessAction {
  type: VideoActionTypes.REGENERATE_VIDEO_SUCCESS;
  payload: { videoId: string };
}

export interface RegenerateVideoFailureAction {
  type: VideoActionTypes.REGENERATE_VIDEO_FAILURE;
  payload: { videoId: string; error: string };
}

export interface EditVideoStartAction {
  type: VideoActionTypes.EDIT_VIDEO_START;
  payload: { videoId: string; sessionToken: string };
}

export interface EditVideoSuccessAction {
  type: VideoActionTypes.EDIT_VIDEO_SUCCESS;
  payload: { videoId: string };
}

export interface EditVideoFailureAction {
  type: VideoActionTypes.EDIT_VIDEO_FAILURE;
  payload: { videoId: string; error: string };
}

export interface SetVideosPageAction {
  type: VideoActionTypes.SET_VIDEOS_PAGE;
  payload: { page: number; size: number };
}

// Utility type for all actions
export type VideoAction =
  | FetchVideosStartAction
  | FetchVideosSuccessAction
  | FetchVideosFailureAction
  | LikeVideoStartAction
  | LikeVideoSuccessAction
  | LikeVideoFailureAction
  | DeleteVideoStartAction
  | DeleteVideoSuccessAction
  | DeleteVideoFailureAction
  | UpdateVideoStatusStartAction
  | UpdateVideoStatusSuccessAction
  | UpdateVideoStatusFailureAction
  | MakeTrailerStartAction
  | MakeTrailerSuccessAction
  | MakeTrailerFailureAction
  | UploadMediaStartAction
  | UploadMediaSuccessAction
  | UploadMediaFailureAction
  | FetchAvailableShotsStartAction
  | FetchAvailableShotsSuccessAction
  | FetchAvailableShotsFailureAction
  | RegenerateVideoStartAction
  | RegenerateVideoSuccessAction
  | RegenerateVideoFailureAction
  | EditVideoStartAction
  | EditVideoSuccessAction
  | EditVideoFailureAction
  | SetVideosPageAction;

// src/types/index.ts
