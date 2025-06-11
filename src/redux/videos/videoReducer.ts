// src/features/videos/reducers.ts
import { VideoActionTypes, Render } from 'src/redux/types';
import { VideoAction } from '@/redux/types/videoActionTypes';

interface VideoState {
  videos: Render[];
  loading: boolean;
  hasMore: boolean;
  page: number;
  error: string | null;
}

const initialState: VideoState = {
  videos: [],
  loading: false,
  hasMore: true,
  page: 1,
  error: null,
};

export function videoReducer(
  state = initialState,
  action: VideoAction,
): VideoState {
  switch (action.type) {
    case VideoActionTypes.FETCH_VIDEOS_START:
      return { ...state, loading: true };
    case VideoActionTypes.FETCH_VIDEOS_SUCCESS:
      return {
        ...state,
        loading: false,
        videos: [...state.videos, ...action.payload.videos],
        hasMore: action.payload.hasMore,
        page: state.page + 1,
      };
    case VideoActionTypes.FETCH_VIDEOS_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case VideoActionTypes.LIKE_VIDEO_START:
    case VideoActionTypes.DELETE_VIDEO_START:
    case VideoActionTypes.UPDATE_VIDEO_STATUS_START:
    case VideoActionTypes.MAKE_TRAILER_START:
      return { ...state, loading: true };
    case VideoActionTypes.LIKE_VIDEO_SUCCESS:
    case VideoActionTypes.DELETE_VIDEO_SUCCESS:
      return {
        ...state,
        videos: state.videos.filter(
          (video) => video.id !== Number(action.payload.renderId),
        ),
      };
    case VideoActionTypes.UPDATE_VIDEO_STATUS_SUCCESS:
    case VideoActionTypes.MAKE_TRAILER_SUCCESS:
      return { ...state, loading: false };
    case VideoActionTypes.LIKE_VIDEO_FAILURE:
    case VideoActionTypes.DELETE_VIDEO_FAILURE:
    case VideoActionTypes.UPDATE_VIDEO_STATUS_FAILURE:
    case VideoActionTypes.MAKE_TRAILER_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case VideoActionTypes.UPLOAD_MEDIA_START:
      return { ...state, loading: true };
    case VideoActionTypes.UPLOAD_MEDIA_SUCCESS:
      return { ...state, loading: false };
    case VideoActionTypes.UPLOAD_MEDIA_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case VideoActionTypes.SET_VIDEOS_PAGE:
      return { ...state, videos: [], loading: true };
    case VideoActionTypes.FETCH_AVAILABLE_SHOTS_START:
      return { ...state, loading: true };
    case VideoActionTypes.FETCH_AVAILABLE_SHOTS_SUCCESS:
      return { ...state, loading: false };
    case VideoActionTypes.FETCH_AVAILABLE_SHOTS_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case VideoActionTypes.REGENERATE_VIDEO_START:
      return { ...state, loading: true };
    case VideoActionTypes.REGENERATE_VIDEO_SUCCESS:
      return { ...state, loading: false };
    case VideoActionTypes.REGENERATE_VIDEO_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case VideoActionTypes.EDIT_VIDEO_START:
      return { ...state, loading: true };
    case VideoActionTypes.EDIT_VIDEO_SUCCESS:
      return { ...state, loading: false };
    case VideoActionTypes.EDIT_VIDEO_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    default:
      return state;
  }
}
