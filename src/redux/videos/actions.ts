// src/features/videos/actions.ts
import {
  VideoActionTypes,
  FetchVideosStartAction,
  FetchVideosSuccessAction,
  FetchVideosFailureAction,
  LikeVideoStartAction,
  LikeVideoSuccessAction,
  LikeVideoFailureAction,
} from '@/redux/types/videoActionTypes';
import { Render, Trailer, RenderState } from '@/redux/types';

// Action creator for starting the fetch videos process
export const fetchVideosStart = (
  sessionToken: string,
  page: number = 1,
): FetchVideosStartAction => ({
  type: VideoActionTypes.FETCH_VIDEOS_START,
  payload: { sessionToken, page },
});

export const setVideosPage = (page: number) => ({
  type: VideoActionTypes.SET_VIDEOS_PAGE,
  payload: { page },
});

// Action creator for successful video fetch
export const fetchVideosSuccess = (payload: {
  videos: Render[];
  total: number;
  page: number;
  size: number;
  hasMore: boolean;
}): FetchVideosSuccessAction => ({
  type: VideoActionTypes.FETCH_VIDEOS_SUCCESS,
  payload,
});

// Action creator for failed video fetch
export const fetchVideosFailure = (
  error: string,
): FetchVideosFailureAction => ({
  type: VideoActionTypes.FETCH_VIDEOS_FAILURE,
  payload: { error },
});

// Like video
export const likeVideoStart = (
  renderId: number,
  sessionToken: string,
): LikeVideoStartAction => ({
  type: VideoActionTypes.LIKE_VIDEO_START,
  payload: { renderId, sessionToken },
});

export const likeVideoSuccess = (renderId: number): LikeVideoSuccessAction => ({
  type: VideoActionTypes.LIKE_VIDEO_SUCCESS,
  payload: { renderId },
});

export const likeVideoFailure = (
  renderId: number,
  error: string,
): LikeVideoFailureAction => ({
  type: VideoActionTypes.LIKE_VIDEO_FAILURE,
  payload: { renderId, error },
});

// Delete video actions
export const deleteVideoStart = (renderId: number, sessionToken: string) => ({
  type: VideoActionTypes.DELETE_VIDEO_START,
  payload: { renderId, sessionToken },
});

export const deleteVideoSuccess = (renderId: number) => ({
  type: VideoActionTypes.DELETE_VIDEO_SUCCESS,
  payload: { renderId },
});

export const deleteVideoFailure = (renderId: number, error: string) => ({
  type: VideoActionTypes.DELETE_VIDEO_FAILURE,
  payload: { renderId, error },
});

// Update video status actions
export const updateVideoStatusStart = (
  videoId: string,
  status: RenderState,
  sessionToken: string,
) => ({
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_START,
  payload: { videoId, status, sessionToken },
});

export const updateVideoStatusSuccess = (
  videoId: string,
  status: RenderState,
) => ({
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_SUCCESS,
  payload: { videoId, status },
});

export const updateVideoStatusFailure = (videoId: string, error: string) => ({
  type: VideoActionTypes.UPDATE_VIDEO_STATUS_FAILURE,
  payload: { videoId, error },
});

// Make trailer actions
export const makeTrailerStart = (
  payload: Partial<Trailer>,
  sessionToken: string,
) => ({
  type: VideoActionTypes.MAKE_TRAILER_START,
  payload: { ...payload, sessionToken },
});

export const makeTrailerSuccess = (trailer: Trailer) => ({
  type: VideoActionTypes.MAKE_TRAILER_SUCCESS,
  payload: { trailer },
});

export const makeTrailerFailure = (error: string) => ({
  type: VideoActionTypes.MAKE_TRAILER_FAILURE,
  payload: { error },
});

// Upload media actions
export const uploadMediaStart = (formData: FormData, sessionToken: string) => ({
  type: VideoActionTypes.UPLOAD_MEDIA_START,
  payload: { formData, sessionToken },
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const uploadMediaSuccess = (response: any) => ({
  type: VideoActionTypes.UPLOAD_MEDIA_SUCCESS,
  payload: response,
});

export const uploadMediaFailure = (error: string) => ({
  type: VideoActionTypes.UPLOAD_MEDIA_FAILURE,
  payload: error,
});

export const fetchAvailableShotsStart = (
  storyId: string,
  sessionToken: string,
) => ({
  type: VideoActionTypes.FETCH_AVAILABLE_SHOTS_START,
  payload: { storyId, sessionToken },
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const fetchAvailableShotsSuccess = (shots: any[]) => ({
  type: VideoActionTypes.FETCH_AVAILABLE_SHOTS_SUCCESS,
  payload: shots,
});

export const fetchAvailableShotsFailure = (error: string) => ({
  type: VideoActionTypes.FETCH_AVAILABLE_SHOTS_FAILURE,
  payload: error,
});

// Regenerate video Actions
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

export const regenerateVideoFailure = (videoId: string, error: string) => ({
  type: VideoActionTypes.REGENERATE_VIDEO_FAILURE,
  payload: { videoId, error },
});

// Edit video Actions
export const editVideoStart = (
  videoId: string,
  sessionToken: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  newVideoData: any,
) => ({
  type: VideoActionTypes.EDIT_VIDEO_START,
  payload: { videoId, sessionToken, newVideoData },
});

export const editVideoSuccess = (videoId: string) => ({
  type: VideoActionTypes.EDIT_VIDEO_SUCCESS,
  payload: { videoId },
});

export const editVideoFailure = (videoId: string, error: string) => ({
  type: VideoActionTypes.EDIT_VIDEO_FAILURE,
  payload: { videoId, error },
});
